import { setTimeout as delay } from 'node:timers/promises';

import OpenAI from 'openai';

import type { GenerationSlot } from './manifest.ts';

export const IMAGE_MODEL = 'gpt-image-2';
export const IMAGE_QUALITY = 'medium' as const;
export const MAX_API_ATTEMPTS = 4;

export interface TokenUsage {
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
}

export interface GeneratedImage {
  bytes: Buffer;
  generatedAt: string;
  model: string;
  quality: typeof IMAGE_QUALITY;
  apiSize: string;
  usage?: TokenUsage;
  costUsd: number;
}

function roundUpToMultiple(value: number, multiple: number): number {
  return Math.ceil(value / multiple) * multiple;
}

/**
 * Generate close to the requested 2x dimensions. GPT Image 2 accepts flexible
 * sizes when both edges are multiples of 16 and the documented pixel/aspect
 * limits are respected. The tiny remainder is removed by Sharp.
 */
export function generationSizeFor(slot: GenerationSlot): string {
  const width = roundUpToMultiple(slot.width * 2, 16);
  const height = roundUpToMultiple(slot.height * 2, 16);
  const longEdge = Math.max(width, height);
  const shortEdge = Math.min(width, height);
  const pixels = width * height;

  if (longEdge > 3840 || longEdge / shortEdge > 3 || pixels < 655_360 || pixels > 8_294_400) {
    throw new Error(`Requested API size ${width}x${height} is invalid for ${slot.id}`);
  }

  return `${width}x${height}`;
}

function isRetryable(error: unknown): boolean {
  const status =
    error instanceof OpenAI.APIError
      ? error.status
      : typeof error === 'object' && error !== null && 'status' in error
        ? Number((error as { status?: unknown }).status)
        : undefined;

  return status === 429 || (status !== undefined && status >= 500 && status <= 599);
}

function usageFromResponse(
  response: Awaited<ReturnType<OpenAI['images']['generate']>>,
): TokenUsage | undefined {
  if (!('usage' in response) || !response.usage) return undefined;
  return {
    inputTokens: response.usage.input_tokens,
    outputTokens: response.usage.output_tokens,
    totalTokens: response.usage.total_tokens,
  };
}

export function costFromUsage(usage?: TokenUsage): number {
  if (!usage) return 0;
  // Standard gpt-image-2 pricing verified 2026-08-21: $5/M text input,
  // $30/M image output. Generation has no image input tokens.
  return usage.inputTokens * 0.000005 + usage.outputTokens * 0.00003;
}

/** Approximation for preflight only; actual spend is calculated from API usage. */
export function estimateGenerationCost(slot: GenerationSlot): number {
  const [width, height] = generationSizeFor(slot).split('x').map(Number);
  const square = Math.abs(width / height - 1) < 0.08;
  const baselinePixels = square ? 1024 * 1024 : 1536 * 1024;
  const publishedMediumCost = square ? 0.053 : 0.041;
  return publishedMediumCost * ((width * height) / baselinePixels);
}

export async function generateImage(
  client: OpenAI,
  slot: GenerationSlot,
  prompt: string,
): Promise<GeneratedImage> {
  const apiSize = generationSizeFor(slot);

  for (let attempt = 1; attempt <= MAX_API_ATTEMPTS; attempt += 1) {
    try {
      const response = await client.images.generate({
        model: IMAGE_MODEL,
        prompt,
        n: 1,
        quality: IMAGE_QUALITY,
        size: apiSize,
        output_format: 'png',
        background: 'opaque',
      });

      const encoded = response.data?.[0]?.b64_json;
      if (!encoded) throw new Error(`OpenAI returned no base64 image for ${slot.id}`);

      const usage = usageFromResponse(response);
      return {
        bytes: Buffer.from(encoded, 'base64'),
        generatedAt: new Date(response.created * 1000).toISOString(),
        model: IMAGE_MODEL,
        quality: IMAGE_QUALITY,
        apiSize,
        usage,
        costUsd: usage ? costFromUsage(usage) : estimateGenerationCost(slot),
      };
    } catch (error) {
      if (!isRetryable(error) || attempt === MAX_API_ATTEMPTS) throw error;

      const backoffMs = 1000 * 2 ** (attempt - 1) + Math.floor(Math.random() * 250);
      console.warn(
        `[${slot.id}] API attempt ${attempt}/${MAX_API_ATTEMPTS} failed; retrying in ${backoffMs}ms.`,
      );
      await delay(backoffMs);
    }
  }

  throw new Error(`Generation exhausted without a result for ${slot.id}`);
}
