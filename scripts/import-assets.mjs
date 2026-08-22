/**
 * Imports source images into public/images and wires them into the manifest.
 *
 * Source of truth is `src/assets/images/`, where files are named
 * `<slot-id>-<width>x<height>.png` — the convention the asset brief in
 * `public/images/README.md` asks for.
 *
 * For each file this script:
 *   1. parses the slot id and dimensions out of the filename
 *   2. checks the slot actually exists in src/data/imageManifest.ts
 *   3. checks the real pixel dimensions match both the filename and the slot
 *   4. writes a set of optimised WebP widths to public/images/
 *
 * Three widths per image — quarter, half and native — served through a
 * `srcset` with `w` descriptors rather than a 1x/2x pair. Width descriptors
 * are the right tool here because these boxes are fluid: the category hero is
 * 1680px of source rendering into anything from a 360px phone to a 2560px
 * desktop, and a phone downloading the 1680px file was costing about a second
 * of largest-contentful-paint. The `sizes` attribute at each call site tells
 * the browser which one to take.
 *
 * `<slot-id>.webp` is still written at native resolution as the `src`
 * fallback for anything that ignores srcset.
 *
 * It does NOT edit imageManifest.ts — it prints the exact `src` lines to add,
 * and `--write` applies them. Keeping the manifest as hand-edited source means
 * a human can always see which slots are real and which are still scaffolding.
 *
 * Usage:
 *   node scripts/import-assets.mjs           # convert + report
 *   node scripts/import-assets.mjs --write   # also patch the manifest
 */

import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, basename } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = join(root, 'src', 'assets', 'images');
const outDir = join(root, 'public', 'images');
const manifestPath = join(root, 'src', 'data', 'imageManifest.ts');

const WRITE = process.argv.includes('--write');

/** WebP quality. 78 is the point where these photographic sources stop
 *  showing visible artefacts on the dark palette. */
const QUALITY = 78;

/**
 * Scale factors generated per image. Five steps rather than three: browsers
 * multiply the CSS box by device pixel ratio before choosing, and at DPR 1.75
 * a coarse ladder rounds up to the next file and over-fetches by a lot.
 * Anything narrower than MIN_WIDTH is not worth a separate request.
 */
const SCALES = [0.25, 0.4, 0.55, 0.75, 1];
const MIN_WIDTH = 280;


if (!existsSync(sourceDir)) {
  console.error(`[import-assets] No source directory at ${sourceDir}`);
  process.exit(1);
}

const { imageManifest } = await import(pathToFileURL(manifestPath).href);
const slotsById = new Map(imageManifest.map((slot) => [slot.id, slot]));

const files = readdirSync(sourceDir)
  .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
  // logo.png is a lockup, not a slot image — importLogo() handles it below.
  .filter((f) => f.toLowerCase() !== 'logo.png');

if (files.length === 0) {
  console.error('[import-assets] No images found.');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

const imported = [];
const problems = [];
let sourceBytes = 0;
let outputBytes = 0;

for (const file of files.sort()) {
  const stem = basename(file).replace(/\.(png|jpe?g|webp)$/i, '');
  const match = stem.match(/^(.+)-(\d+)x(\d+)$/);

  if (!match) {
    problems.push(`${file}: filename is not <slot-id>-<width>x<height>`);
    continue;
  }

  const [, slotId, declaredW, declaredH] = match;
  const slot = slotsById.get(slotId);

  if (!slot) {
    problems.push(`${file}: "${slotId}" is not a slot in imageManifest.ts`);
    continue;
  }

  const sourcePath = join(sourceDir, file);
  const image = sharp(sourcePath);
  const meta = await image.metadata();

  if (meta.width !== Number(declaredW) || meta.height !== Number(declaredH)) {
    problems.push(
      `${file}: is ${meta.width}x${meta.height} but the filename says ${declaredW}x${declaredH}`,
    );
    continue;
  }

  // The manifest is the spec; warn loudly if the asset does not meet it.
  if (meta.width < slot.width || meta.height < slot.height) {
    problems.push(
      `${file}: ${meta.width}x${meta.height} is smaller than the slot spec ${slot.width}x${slot.height}`,
    );
    continue;
  }

  const ratioDrift = Math.abs(meta.width / meta.height - slot.width / slot.height);
  if (ratioDrift > 0.02) {
    problems.push(
      `${file}: aspect ratio ${(meta.width / meta.height).toFixed(3)} does not match slot ratio ${slot.ratio}`,
    );
    continue;
  }

  sourceBytes += statSync(sourcePath).size;

  // Native-resolution fallback for anything that ignores srcset.
  const outPath = join(outDir, `${slotId}.webp`);
  await sharp(sourcePath).webp({ quality: QUALITY, effort: 6 }).toFile(outPath);
  let slotBytes = statSync(outPath).size;

  // Responsive widths.
  const widths = [
    ...new Set(
      SCALES.map((scale) => Math.round(meta.width * scale)).filter(
        (width) => width >= MIN_WIDTH && width <= meta.width,
      ),
    ),
  ].sort((a, b) => a - b);

  for (const width of widths) {
    if (width === meta.width) continue; // already written above
    const variantPath = join(outDir, `${slotId}-${width}.webp`);
    await sharp(sourcePath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 6 })
      .toFile(variantPath);
    slotBytes += statSync(variantPath).size;
  }

  outputBytes += slotBytes;

  imported.push({
    slotId,
    width: meta.width,
    height: meta.height,
    widths,
    src: `/images/${slotId}.webp`,
    sourceKB: statSync(sourcePath).size / 1024,
    outKB: slotBytes / 1024,
  });
}

/* ==================================================================== *
 * LOGO
 *
 * `logo.png` does not follow the <slot-id>-<w>x<h> convention and needs
 * different treatment, so it is handled separately.
 *
 * The supplied file has a solid white background, not transparency. Dropped
 * straight onto the site's #0B0D12 chrome that would be a white box. A plain
 * near-white-to-transparent threshold is not safe either: the lower half of
 * the ball and the whole "BOOST" wordmark are white, and a threshold would
 * punch holes straight through them. So the background is removed by flood
 * fill from the edges, which only clears the *connected outer* region, then
 * feathered so the anti-aliased pixels along the outline do not leave a pale
 * halo.
 * ==================================================================== */

async function importLogo() {
  const logoPath = join(sourceDir, 'logo.png');
  if (!existsSync(logoPath)) return null;

  const { data, info } = await sharp(logoPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const at = (x, y) => (y * width + x) * channels;

  const isBackgroundish = (i) => {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const min = Math.min(r, g, b);
    return min > 224 && Math.max(r, g, b) - min < 22;
  };

  const isBg = new Uint8Array(width * height);
  const stack = [];
  for (let x = 0; x < width; x++) stack.push([x, 0], [x, height - 1]);
  for (let y = 0; y < height; y++) stack.push([0, y], [width - 1, y]);

  while (stack.length) {
    const [x, y] = stack.pop();
    if (x < 0 || y < 0 || x >= width || y >= height) continue;
    const p = y * width + x;
    if (isBg[p] || !isBackgroundish(at(x, y))) continue;
    isBg[p] = 1;
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }

  for (let p = 0; p < width * height; p++) {
    if (isBg[p]) data[p * channels + 3] = 0;
  }

  // Feather the anti-aliased boundary.
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const p = y * width + x;
      if (isBg[p]) continue;
      if (!(isBg[p - 1] || isBg[p + 1] || isBg[p - width] || isBg[p + width])) continue;
      const i = at(x, y);
      const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
      if (lum > 150) data[i + 3] = Math.round(255 * Math.max(0, (224 - lum) / 74));
    }
  }

  const transparent = await sharp(data, { raw: { width, height, channels } }).png().toBuffer();
  const trimmedBuffer = await sharp(transparent).trim({ threshold: 1 }).png().toBuffer();
  const trimmed = await sharp(trimmedBuffer).metadata();

  const widths = [120, 240, trimmed.width].filter((w, i, a) => w <= trimmed.width && a.indexOf(w) === i);
  let bytes = 0;
  for (const w of widths) {
    const name = w === trimmed.width ? 'logo.webp' : `logo-${w}.webp`;
    await sharp(trimmedBuffer)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 90, effort: 6 })
      .toFile(join(outDir, name));
    bytes += statSync(join(outDir, name)).size;
  }

  // Favicon and apple-touch icon, padded to a square so the lockup is not
  // cropped by the browser's rounding.
  const square = Math.max(trimmed.width, trimmed.height);
  const padded = await sharp(trimmedBuffer)
    .extend({
      top: Math.round((square - trimmed.height) / 2),
      bottom: square - trimmed.height - Math.round((square - trimmed.height) / 2),
      left: Math.round((square - trimmed.width) / 2),
      right: square - trimmed.width - Math.round((square - trimmed.width) / 2),
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  for (const [size, name] of [[180, 'apple-touch-icon.png'], [32, 'favicon-32.png'], [16, 'favicon-16.png']]) {
    await sharp(padded).resize(size, size).png().toFile(join(root, 'public', name));
    bytes += statSync(join(root, 'public', name)).size;
  }

  return {
    width: trimmed.width,
    height: trimmed.height,
    widths,
    sourceKB: statSync(logoPath).size / 1024,
    outKB: bytes / 1024,
    clearedPct: (isBg.reduce((n, v) => n + v, 0) / (width * height)) * 100,
  };
}

const logo = await importLogo();

/* ---- Report ------------------------------------------------------- */

console.log(`\n[import-assets] ${imported.length} of ${files.length} files imported\n`);
for (const entry of imported) {
  const savings = 100 - (entry.outKB / entry.sourceKB) * 100;
  console.log(
    `  ${entry.slotId.padEnd(34)} ${entry.sourceKB.toFixed(0).padStart(5)} KB PNG -> ` +
      `${entry.outKB.toFixed(0).padStart(4)} KB WebP  (-${savings.toFixed(0)}%)  ` +
      `widths ${entry.widths.join('/')}`,
  );
}

if (logo) {
  console.log(
    `\n  ${'logo.png'.padEnd(34)} ${logo.sourceKB.toFixed(0).padStart(5)} KB PNG -> ` +
      `${logo.outKB.toFixed(0).padStart(4)} KB WebP  ${logo.width}x${logo.height}  ` +
      `widths ${logo.widths.join('/')}\n` +
      `  ${' '.repeat(34)} ${logo.clearedPct.toFixed(0)}% white background flood-filled away, + favicons`,
  );
}

if (problems.length) {
  console.log(`\n[import-assets] ${problems.length} problem(s):`);
  for (const problem of problems) console.log(`  ! ${problem}`);
}

console.log(
  `\n  total: ${(sourceBytes / 1024 / 1024).toFixed(1)} MB -> ${(outputBytes / 1024 / 1024).toFixed(1)} MB ` +
    `(-${(100 - (outputBytes / sourceBytes) * 100).toFixed(0)}%)`,
);

const stillMissing = imageManifest.filter(
  (slot) => !imported.some((entry) => entry.slotId === slot.id),
);
console.log(`  ${stillMissing.length} slots still without an asset\n`);

/* ---- Patch the manifest -------------------------------------------- */

if (!WRITE) {
  console.log('Run with --write to add the src/widths lines to imageManifest.ts.\n');
  process.exit(problems.length ? 1 : 0);
}

let source = readFileSync(manifestPath, 'utf8');
let patched = 0;

for (const entry of imported) {
  // Find this slot's object literal and insert src/src2x before its closing
  // brace, unless it already has them.
  const idPattern = new RegExp(
    `(\\{[^{}]*?id: '${entry.slotId.replace(/[.*+?^$()|[\]\\]/g, '\\$&')}',[^{}]*?)(\\n  \\})`,
    's',
  );
  const match = source.match(idPattern);
  if (!match) continue;
  if (match[1].includes('src:')) continue;

  const lines = [`    src: '${entry.src}',`];
  if (entry.src2x) lines.push(`    src2x: '${entry.src2x}',`);

  source = source.replace(idPattern, `$1\n${lines.join('\n')}$2`);
  patched += 1;
}

writeFileSync(manifestPath, source, 'utf8');
console.log(`[import-assets] patched ${patched} manifest entries.\n`);
process.exit(problems.length ? 1 : 0);
