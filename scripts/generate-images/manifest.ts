import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { HOUSE_STYLE, IP_SAFE_CONSTRAINTS } from './style.ts';

export type ImageGroup = 'hero' | 'category-tile' | 'category-hero' | 'about' | 'wtb' | 'social';

export interface CropOffset {
  /** Horizontal crop bias from -1 (left) to 1 (right). */
  x: number;
  /** Vertical crop bias from -1 (top) to 1 (bottom). */
  y: number;
}

export interface GenerationSlot {
  id: string;
  group: ImageGroup;
  ratio: string;
  width: number;
  height: number;
  prompt: string;
  cropOffset: CropOffset;
  promptNotes?: string;
  luminanceCeiling?: number;
}

const scriptDirectory = dirname(fileURLToPath(import.meta.url));

export const PROJECT_ROOT = resolve(scriptDirectory, '..', '..');
export const RAW_DIRECTORY = resolve(scriptDirectory, '.raw');
export const OUTPUT_DIRECTORY = resolve(PROJECT_ROOT, 'public', 'images', 'generated');
export const REPORT_PATH = resolve(PROJECT_ROOT, 'GENERATED-IMAGES.md');
export const CONTACT_SHEET_PATH = resolve(scriptDirectory, 'contact-sheet.html');

const centered: CropOffset = { x: 0, y: 0 };

/**
 * Site-driven inventory captured from the rendered ImageSlot boxes.
 * Product slots, official marketplace logos, and the real founder portrait are
 * deliberately absent. Those remain client-supplied assets.
 */
export const IMAGE_SLOTS: readonly GenerationSlot[] = [
  {
    id: 'home-hero-primary',
    group: 'hero',
    ratio: '16/9',
    width: 1600,
    height: 900,
    cropOffset: { x: -0.12, y: 0 },
    prompt:
      "A collector's desk at a low three-quarter angle. Several plain matte sealed boxes stacked with no printed artwork, a fan of blank-backed trading cards in clear sleeves, a soft cloth, and cotton gloves. Gold rim light along the box edges. Foreground out of focus. Wide composition with empty space on the right for a headline.",
  },
  {
    id: 'home-category-displays',
    group: 'category-tile',
    ratio: '16/9',
    width: 1200,
    height: 675,
    cropOffset: centered,
    prompt:
      'Three plain matte sealed boxes standing in a row on dark stone, staggered in depth, with no printed artwork. Gold rim light on the leading edges. Wide crop, subjects kept low enough for a category label.',
  },
  {
    id: 'home-category-etbs',
    group: 'category-tile',
    ratio: '1/1',
    width: 800,
    height: 800,
    cropOffset: { x: 0, y: 0.1 },
    prompt:
      'A single square matte storage box with a subtly textured lid, corner facing the camera, on dark slate with a soft shadow pooling beneath. No printed artwork.',
  },
  {
    id: 'home-category-boosters',
    group: 'category-tile',
    ratio: '1/1',
    width: 800,
    height: 800,
    cropOffset: centered,
    prompt:
      'A loose fan of small sealed foil packets with plain metallic surfaces and no printing, scattered across a dark surface, one catching a bright specular highlight.',
  },
  {
    id: 'home-category-singles',
    group: 'category-tile',
    ratio: '1/1',
    width: 800,
    height: 800,
    cropOffset: centered,
    prompt:
      'Four blank-backed trading cards in clear sleeves overlapping in a loose diagonal cascade on dark slate, shallow focus so only the second card is sharp.',
  },
  {
    id: 'home-category-graded',
    group: 'category-tile',
    ratio: '4/5',
    width: 800,
    height: 1000,
    cropOffset: { x: 0.08, y: 0 },
    prompt:
      'Two plain acrylic card slabs with completely blank label bars leaning against each other, cool refracted light through the acrylic edges, one gold highlight along the top rail.',
  },
  {
    id: 'home-category-accessories',
    group: 'category-tile',
    ratio: '1/1',
    width: 800,
    height: 800,
    cropOffset: centered,
    prompt:
      'A neat stack of clear card sleeves, two plain black toploaders, and a closed dark binder with a completely plain cover, arranged with generous space around them.',
  },
  {
    id: 'category-displays-hero',
    group: 'category-hero',
    ratio: '21/9',
    width: 1680,
    height: 720,
    cropOffset: { x: 0.2, y: 0 },
    prompt:
      'A long row of plain matte sealed boxes receding into darkness along the right third of the frame, with no printed artwork. The left two-thirds are empty and softly lit for copy.',
  },
  {
    id: 'category-etbs-hero',
    group: 'category-hero',
    ratio: '21/9',
    width: 1680,
    height: 720,
    cropOffset: { x: 0.24, y: 0 },
    prompt:
      'Two square matte storage boxes at the far right, one open with plain unbranded dividers and sleeves partly visible. Deep shadow fills the left side of the frame.',
  },
  {
    id: 'category-boosters-hero',
    group: 'category-hero',
    ratio: '21/9',
    width: 1680,
    height: 720,
    cropOffset: { x: 0.15, y: 0.05 },
    prompt:
      'A scatter of plain metallic foil packets with no printing trailing diagonally from the bottom-right toward centre and fading into black on the left.',
  },
  {
    id: 'category-singles-hero',
    group: 'category-hero',
    ratio: '21/9',
    width: 1680,
    height: 720,
    cropOffset: { x: 0.2, y: 0 },
    prompt:
      'A long shallow-focus row of blank sleeved trading cards standing on edge in a plain storage box, cropped tight top and bottom, extending off the right edge. Left side near-black and empty.',
  },
  {
    id: 'category-graded-hero',
    group: 'category-hero',
    ratio: '21/9',
    width: 1680,
    height: 720,
    cropOffset: { x: 0.25, y: 0 },
    prompt:
      'Four blank acrylic slabs with blank abstract label bars standing in a row at the right of frame, backlit so the acrylic edges form bright vertical lines. Left side in near-black.',
  },
  {
    id: 'category-accessories-hero',
    group: 'category-hero',
    ratio: '21/9',
    width: 1680,
    height: 720,
    cropOffset: { x: 0, y: 0.2 },
    prompt:
      'An overhead line of clear sleeves, plain toploaders, and a closed unbranded binder arranged along the bottom edge. Empty dark space fills the upper two-thirds.',
  },
  {
    id: 'about-story-origin',
    group: 'about',
    ratio: '4/5',
    width: 900,
    height: 1125,
    cropOffset: { x: 0, y: 0.05 },
    prompt:
      'A well-used dark binder open on a table, filled only with empty clear card pockets and a few blank card backs. Warm, slightly imperfect natural detail, personal and lived-in without showing any identifiable collection artwork.',
    promptNotes:
      'Rewritten from a real childhood collection to an unbranded empty binder so no trading-card artwork or character IP is fabricated.',
  },
  {
    id: 'about-story-sourcing',
    group: 'about',
    ratio: '4/5',
    width: 900,
    height: 1125,
    cropOffset: { x: 0, y: 0.08 },
    prompt:
      'Plain sealed shipping cartons and matte unbranded boxes on a low warehouse pallet, being checked by anonymous cotton-gloved hands cropped at the wrists. No labels, addresses, or printed artwork.',
  },
  {
    id: 'about-workspace',
    group: 'about',
    ratio: '16/9',
    width: 1400,
    height: 788,
    cropOffset: centered,
    prompt:
      'A wide view of a small home-office packing workspace at night. Dark desk, warm task lamp, monitor glow without visible screen content, mailers, tape, and shelves of plain boxes behind. Chair pushed back, nobody present.',
  },
  {
    id: 'wtb-cardmarket-storefront',
    group: 'wtb',
    ratio: '16/9',
    width: 1400,
    height: 788,
    cropOffset: centered,
    prompt:
      'An open cardboard shipping box seen from above on a dark surface, plain packing material inside, empty and waiting. Warm light from one side, no labels or branding.',
    promptNotes:
      'Rewritten from a branded marketplace screenshot to an abstract shipping scene under the no-marketplace-logo rule.',
  },
  {
    id: 'wtb-ricardo-storefront',
    group: 'wtb',
    ratio: '16/9',
    width: 1400,
    height: 788,
    cropOffset: centered,
    prompt:
      'A sealed plain rigid mailer beside a set of keys and a phone face-down on a dark desk. Implied local handover, nothing branded, no screen content.',
    promptNotes:
      'Rewritten from a branded marketplace screenshot to an abstract handover scene under the no-marketplace-logo rule.',
  },
  {
    id: 'wtb-packed-order',
    group: 'wtb',
    ratio: '4/5',
    width: 900,
    height: 1125,
    cropOffset: { x: 0, y: 0.08 },
    prompt:
      'A rigid mailer, bubble wrap, plain cardboard corner protectors, and a roll of tape on a dark workbench, with one mailer sealed and set aside. No printed labels or addresses.',
  },
  {
    id: 'home-instagram-1',
    group: 'social',
    ratio: '1/1',
    width: 600,
    height: 600,
    cropOffset: centered,
    prompt: 'Tight macro of prismatic foil texture, abstract, mostly violet and cyan.',
  },
  {
    id: 'home-instagram-2',
    group: 'social',
    ratio: '1/1',
    width: 600,
    height: 600,
    cropOffset: centered,
    prompt:
      'A single plain matte sealed box centred on dark slate, completely unprinted and symmetrical, with generous surrounding space.',
  },
  {
    id: 'home-instagram-3',
    group: 'social',
    ratio: '1/1',
    width: 600,
    height: 600,
    cropOffset: { x: 0.1, y: 0 },
    prompt: 'A cascade of blank sleeved trading cards spilling diagonally out of frame.',
  },
  {
    id: 'home-instagram-4',
    group: 'social',
    ratio: '1/1',
    width: 600,
    height: 600,
    cropOffset: { x: 0, y: -0.08 },
    prompt:
      'An anonymous cotton-gloved hand holding one plain acrylic slab with a blank label bar up toward a light source, strongly backlit, wrist cropped and no face visible.',
  },
  {
    id: 'home-instagram-5',
    group: 'social',
    ratio: '1/1',
    width: 600,
    height: 600,
    cropOffset: centered,
    prompt:
      'Overhead view of a packing bench mid-work, with plain mailers, bubble wrap, and tape. Warm, tactile, and slightly cluttered, with no labels or addresses.',
  },
  {
    id: 'home-instagram-6',
    group: 'social',
    ratio: '1/1',
    width: 600,
    height: 600,
    cropOffset: centered,
    prompt:
      'Extreme macro of the bevelled edge of a plain acrylic card slab, gold light refracting through it, no label design visible.',
  },
  {
    id: 'home-instagram-7',
    group: 'social',
    ratio: '1/1',
    width: 600,
    height: 600,
    cropOffset: { x: 0, y: -0.12 },
    prompt:
      'A tall stack of completely plain matte sealed boxes shot from below against near-black, dramatic upward perspective and no printed artwork.',
  },
  {
    id: 'home-instagram-8',
    group: 'social',
    ratio: '1/1',
    width: 600,
    height: 600,
    cropOffset: centered,
    prompt:
      'Two blank sleeved trading cards held side by side between anonymous fingertips, shallow focus, dark backdrop, no face in frame.',
  },
  {
    id: 'home-instagram-9',
    group: 'social',
    ratio: '1/1',
    width: 600,
    height: 600,
    cropOffset: centered,
    prompt:
      'A dark workbench corner at rest: closed plain binder, folded soft cloth, and a task lamp off to one side casting a long shadow. No people.',
  },
] as const;

export function fullPrompt(slot: GenerationSlot, correction?: string): string {
  const sections = [HOUSE_STYLE, slot.prompt, IP_SAFE_CONSTRAINTS];
  if (correction) sections.push(correction);
  return sections.join('\n\n');
}

export function validateGenerationManifest(): void {
  const seen = new Set<string>();

  for (const slot of IMAGE_SLOTS) {
    if (seen.has(slot.id)) throw new Error(`Duplicate generation slot: ${slot.id}`);
    seen.add(slot.id);

    if (slot.width <= 0 || slot.height <= 0) {
      throw new Error(`Invalid target dimensions for ${slot.id}`);
    }
    if (Math.abs(slot.cropOffset.x) > 1 || Math.abs(slot.cropOffset.y) > 1) {
      throw new Error(`Crop offsets for ${slot.id} must stay between -1 and 1`);
    }
  }

  if (IMAGE_SLOTS.length !== 28) {
    throw new Error(`Expected 28 safe site-driven image slots, found ${IMAGE_SLOTS.length}`);
  }
}
