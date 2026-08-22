import { config } from 'dotenv';
import { access, mkdir, writeFile } from 'node:fs/promises';
import OpenAI from 'openai';
import pLimit from 'p-limit';

import {
  IMAGE_SLOTS,
  PROJECT_ROOT,
  RAW_DIRECTORY,
  fullPrompt,
  validateGenerationManifest,
  type GenerationSlot,
} from './manifest.ts';
import { IMAGE_MODEL, IMAGE_QUALITY, estimateGenerationCost, generateImage } from './generate.ts';
import { outputsExist, processRawImage } from './process.ts';
import {
  rawImagePath,
  readMetadata,
  writeContactSheet,
  writeGeneratedReport,
  writeMetadata,
} from './report.ts';

config({ path: `${PROJECT_ROOT}/.env`, quiet: true });

interface CliOptions {
  only?: string;
  group?: string;
  force: boolean;
  dryRun: boolean;
  reprocess: boolean;
}

interface SlotResult {
  id: string;
  status: 'generated' | 'skipped' | 'failed';
  spendUsd: number;
  error?: string;
}

function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    force: false,
    dryRun: false,
    reprocess: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--force') options.force = true;
    else if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--reprocess') options.reprocess = true;
    else if (arg === '--only') options.only = argv[++index];
    else if (arg === '--group') options.group = argv[++index];
    else throw new Error(`Unknown argument: ${arg}`);
  }

  if (options.only && options.group) throw new Error('Use either --only or --group, not both.');
  if (options.force && options.reprocess) {
    throw new Error(
      '--force is not used with images:reprocess; reprocessing always overwrites outputs.',
    );
  }
  return options;
}

function inGroup(slot: GenerationSlot, requested: string): boolean {
  if (slot.group === requested) return true;
  if (requested === 'category')
    return slot.group === 'category-tile' || slot.group === 'category-hero';
  if (requested === 'home') {
    return slot.group === 'hero' || slot.group === 'category-tile' || slot.group === 'social';
  }
  return false;
}

function selectSlots(options: CliOptions): GenerationSlot[] {
  if (options.only) {
    const slot = IMAGE_SLOTS.find((candidate) => candidate.id === options.only);
    if (!slot) throw new Error(`Unknown image slot: ${options.only}`);
    return [slot];
  }

  if (options.group) {
    const slots = IMAGE_SLOTS.filter((slot) => inGroup(slot, options.group as string));
    if (!slots.length) throw new Error(`Unknown or empty image group: ${options.group}`);
    return slots;
  }

  return [...IMAGE_SLOTS];
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

async function pathExists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function dryRun(slots: GenerationSlot[], options: CliOptions) {
  let estimate = 0;
  console.log(`Model: ${IMAGE_MODEL} (${IMAGE_QUALITY})`);
  console.log(`Selected: ${slots.length} slot(s)`);

  for (const slot of slots) {
    const complete = await outputsExist(slot);
    const pending = options.force || !complete;
    const cost = pending ? estimateGenerationCost(slot) : 0;
    estimate += cost;
    console.log(
      `\n[${pending ? 'pending' : 'skip'}] ${slot.id} (${slot.width}x${slot.height}, ${slot.group})`,
    );
    console.log(fullPrompt(slot));
    console.log(`Estimated request cost: $${cost.toFixed(3)}`);
  }

  console.log(`\nEstimated total: $${estimate.toFixed(2)} (preflight approximation)`);
  await writeGeneratedReport();
  const artifacts = await writeContactSheet();
  console.log(`Reports: ${artifacts.report}, ${artifacts.contactSheet}`);
}

async function runSlot(
  client: OpenAI | undefined,
  slot: GenerationSlot,
  options: CliOptions,
): Promise<SlotResult> {
  let spendUsd = 0;

  try {
    const rawPath = rawImagePath(slot);
    const complete = await outputsExist(slot);

    if (!options.reprocess && !options.force && complete) {
      return { id: slot.id, status: 'skipped', spendUsd };
    }

    let metadata = await readMetadata(slot);
    const rawExists = await pathExists(rawPath);

    if (options.reprocess && !rawExists) {
      throw new Error(`No cached raw image exists at ${rawPath}`);
    }

    if (!options.reprocess && (options.force || !rawExists)) {
      if (!client) throw new Error('OpenAI client is unavailable.');
      const prompt = fullPrompt(slot);
      const generated = await generateImage(client, slot, prompt);
      spendUsd += generated.costUsd;
      await writeFile(rawPath, generated.bytes);
      metadata = {
        slotId: slot.id,
        group: slot.group,
        prompt,
        promptNotes: slot.promptNotes,
        generationTimestamp: generated.generatedAt,
        model: generated.model,
        quality: generated.quality,
        apiSize: generated.apiSize,
        rawFilename: rawPath.split(/[\\/]/).pop() as string,
        costUsd: generated.costUsd,
        usage: generated.usage,
      };
      await writeMetadata(slot, metadata);
    }

    if (!metadata) {
      metadata = {
        slotId: slot.id,
        group: slot.group,
        prompt: fullPrompt(slot),
        promptNotes: slot.promptNotes,
        generationTimestamp: new Date().toISOString(),
        model: IMAGE_MODEL,
        quality: IMAGE_QUALITY,
        apiSize: 'cached-raw',
        rawFilename: rawPath.split(/[\\/]/).pop() as string,
        costUsd: 0,
      };
    }

    let processed = await processRawImage(rawPath, slot);

    if (processed.qualityFailures.length && !options.reprocess) {
      if (!client) throw new Error(processed.qualityFailures.join(' '));
      const correction =
        'Quality correction: make the entire exposure substantially darker, retaining deep near-black shadows and only restrained highlights. Average luminance must stay below 0.4.';
      const correctedPrompt = fullPrompt(slot, correction);
      const regenerated = await generateImage(client, slot, correctedPrompt);
      spendUsd += regenerated.costUsd;
      await writeFile(rawPath, regenerated.bytes);
      metadata = {
        ...metadata,
        prompt: correctedPrompt,
        generationTimestamp: regenerated.generatedAt,
        model: regenerated.model,
        quality: regenerated.quality,
        apiSize: regenerated.apiSize,
        costUsd: metadata.costUsd + regenerated.costUsd,
        usage: regenerated.usage,
      };
      processed = await processRawImage(rawPath, slot);
    }

    metadata = {
      ...metadata,
      processedAt: new Date().toISOString(),
      averageLuminance: processed.averageLuminance,
      qualityFailures: processed.qualityFailures,
      crop: processed.crop,
    };
    await writeMetadata(slot, metadata);

    if (processed.qualityFailures.length) {
      return {
        id: slot.id,
        status: 'failed',
        spendUsd,
        error: processed.qualityFailures.join(' '),
      };
    }

    return { id: slot.id, status: 'generated', spendUsd };
  } catch (error) {
    return { id: slot.id, status: 'failed', spendUsd, error: errorMessage(error) };
  }
}

async function main() {
  validateGenerationManifest();
  const options = parseArgs(process.argv.slice(2));
  const slots = selectSlots(options);

  if (options.dryRun) {
    await dryRun(slots, options);
    return;
  }

  await mkdir(RAW_DIRECTORY, { recursive: true });

  const apiRequiredBySlot = await Promise.all(
    slots.map(async (slot) => {
      if (options.reprocess) return false;
      if (options.force) return true;
      return !(await outputsExist(slot)) && !(await pathExists(rawImagePath(slot)));
    }),
  );
  const needsApi = apiRequiredBySlot.some(Boolean);
  const apiKey = process.env.OPENAI_API_KEY;
  if (needsApi && !apiKey) {
    throw new Error(
      'OPENAI_API_KEY is not set. Add it to the local environment or repo .env file, then rerun. Do not commit the key.',
    );
  }

  const client = !options.reprocess && apiKey ? new OpenAI({ apiKey }) : undefined;
  const estimate = slots.reduce(
    (sum, slot, index) => sum + (apiRequiredBySlot[index] ? estimateGenerationCost(slot) : 0),
    0,
  );

  console.log(
    `Starting ${slots.length} slot(s) with concurrency 3. Estimated spend: $${estimate.toFixed(2)}.`,
  );

  const limit = pLimit(3);
  const results = await Promise.all(
    slots.map((slot) => limit(() => runSlot(client, slot, options))),
  );

  await writeGeneratedReport();
  const artifacts = await writeContactSheet();

  const generated = results.filter((result) => result.status === 'generated').length;
  const skipped = results.filter((result) => result.status === 'skipped').length;
  const failed = results.filter((result) => result.status === 'failed');
  const spend = results.reduce((sum, result) => sum + result.spendUsd, 0);

  console.log(
    `Summary: generated ${generated}, skipped ${skipped}, failed ${failed.length}, total spend $${spend.toFixed(4)}.`,
  );
  console.log(`Reports: ${artifacts.report}, ${artifacts.contactSheet}`);
  for (const failure of failed) console.error(`[${failure.id}] ${failure.error}`);

  if (failed.length) process.exitCode = 1;
}

await main().catch((error: unknown) => {
  console.error(errorMessage(error));
  process.exitCode = 1;
});
