import { access, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

import sharp from 'sharp';

import { OUTPUT_DIRECTORY, type GenerationSlot } from './manifest.ts';

export const WEBP_QUALITY = 82;
export const JPEG_QUALITY = 82;

export interface OutputPaths {
  webp1x: string;
  webp2x: string;
  jpeg1x: string;
  jpeg2x: string;
}

export interface ProcessResult {
  outputs: OutputPaths;
  averageLuminance: number;
  qualityFailures: string[];
  crop: { left: number; top: number; width: number; height: number };
}

export function outputPathsFor(slot: GenerationSlot): OutputPaths {
  const oneX = `${slot.id}-${slot.width}x${slot.height}`;
  const twoX = `${slot.id}-${slot.width * 2}x${slot.height * 2}`;
  return {
    webp1x: join(OUTPUT_DIRECTORY, `${oneX}.webp`),
    webp2x: join(OUTPUT_DIRECTORY, `${twoX}.webp`),
    jpeg1x: join(OUTPUT_DIRECTORY, `${oneX}.jpg`),
    jpeg2x: join(OUTPUT_DIRECTORY, `${twoX}.jpg`),
  };
}

export function publicPathsFor(slot: GenerationSlot): {
  src: string;
  src2x: string;
  jpeg: string;
  jpeg2x: string;
} {
  const paths = outputPathsFor(slot);
  const publicPath = (path: string) => `/images/generated/${path.split(/[\\/]/).pop()}`;
  return {
    src: publicPath(paths.webp1x),
    src2x: publicPath(paths.webp2x),
    jpeg: publicPath(paths.jpeg1x),
    jpeg2x: publicPath(paths.jpeg2x),
  };
}

async function exists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

export async function outputsExist(slot: GenerationSlot): Promise<boolean> {
  const paths = Object.values(outputPathsFor(slot));
  const results = await Promise.all(paths.map((path) => exists(path)));
  return results.every(Boolean);
}

function cropFor(
  sourceWidth: number,
  sourceHeight: number,
  slot: GenerationSlot,
): { left: number; top: number; width: number; height: number } {
  const targetAspect = slot.width / slot.height;
  let width = sourceWidth;
  let height = Math.round(width / targetAspect);

  if (height > sourceHeight) {
    height = sourceHeight;
    width = Math.round(height * targetAspect);
  }

  width = Math.min(width, sourceWidth);
  height = Math.min(height, sourceHeight);

  const maxLeft = sourceWidth - width;
  const maxTop = sourceHeight - height;
  const horizontalBias = (slot.cropOffset.x + 1) / 2;
  const verticalBias = (slot.cropOffset.y + 1) / 2;

  return {
    left: Math.round(maxLeft * horizontalBias),
    top: Math.round(maxTop * verticalBias),
    width,
    height,
  };
}

function prepared(rawPath: string, crop: ProcessResult['crop'], width: number, height: number) {
  return sharp(rawPath, { failOn: 'warning' })
    .rotate()
    .extract(crop)
    .resize(width, height, { fit: 'fill', kernel: sharp.kernel.lanczos3 })
    .toColourspace('srgb')
    .withIccProfile('srgb');
}

async function averageLuminance(path: string): Promise<number> {
  const stats = await sharp(path).toColourspace('srgb').stats();
  const [red, green, blue] = stats.channels;
  if (!red || !green || !blue) throw new Error(`Could not read RGB statistics from ${path}`);
  return (0.2126 * red.mean + 0.7152 * green.mean + 0.0722 * blue.mean) / 255;
}

export async function processRawImage(
  rawPath: string,
  slot: GenerationSlot,
): Promise<ProcessResult> {
  await mkdir(OUTPUT_DIRECTORY, { recursive: true });

  const metadata = await sharp(rawPath, { failOn: 'warning' }).metadata();
  if (!metadata.width || !metadata.height) {
    throw new Error(`Raw image dimensions are unavailable for ${slot.id}`);
  }

  const crop = cropFor(metadata.width, metadata.height, slot);
  const outputs = outputPathsFor(slot);

  await Promise.all([
    prepared(rawPath, crop, slot.width, slot.height)
      .webp({ quality: WEBP_QUALITY, smartSubsample: true })
      .toFile(outputs.webp1x),
    prepared(rawPath, crop, slot.width * 2, slot.height * 2)
      .webp({ quality: WEBP_QUALITY, smartSubsample: true })
      .toFile(outputs.webp2x),
    prepared(rawPath, crop, slot.width, slot.height)
      .jpeg({ quality: JPEG_QUALITY, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(outputs.jpeg1x),
    prepared(rawPath, crop, slot.width * 2, slot.height * 2)
      .jpeg({ quality: JPEG_QUALITY, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(outputs.jpeg2x),
  ]);

  const luminance = await averageLuminance(outputs.webp1x);
  const ceiling = slot.luminanceCeiling ?? 0.4;
  const qualityFailures =
    luminance > ceiling
      ? [`Average luminance ${luminance.toFixed(3)} exceeds the ${ceiling.toFixed(2)} ceiling.`]
      : [];

  return { outputs, averageLuminance: luminance, qualityFailures, crop };
}
