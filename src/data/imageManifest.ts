/**
 * IMAGE MANIFEST — the single source of truth for every image position.
 *
 * No real photography exists yet. Every image on the site renders through
 * <ImageSlot />, which reads its spec from this file. Adding a real asset is a
 * one-line change: set `src` on the manifest entry.
 *
 * `public/images/README.md` is generated from this file on every build
 * (`pnpm assets:manifest`). That generated file is the asset request list sent
 * to the client, so keep `intent` specific and useful — it becomes a photo
 * brief, and it doubles as the alt text for the placeholder.
 *
 * Rules:
 *  - ids are unique and kebab-case: <page>-<section>-<subject>
 *  - width/height are the TARGET intrinsic pixel dimensions at 1x
 *  - ratio must equal width/height, enforced by a dev-time assertion
 *  - `priority: true` only for above-the-fold images (currently: one)
 */

// Explicit .ts extension: scripts/generate-image-readme.mjs imports this module
// directly under Node, which does not resolve extensionless specifiers.
import { products, PRODUCT_IMAGE_INTENTS } from './products.ts';

/**
 * Aspect ratio as a CSS `aspect-ratio` value. The named ratios below are the
 * ones the design uses; the template literal allows a real asset's own ratio,
 * because a supplied logo or photograph should be described accurately rather
 * than resampled to fit a tidier number.
 */
export type ImageRatio =
  '16/9' | '4/5' | '1/1' | '3/4' | '3/1' | '21/9' | '1.91/1' | `${number}/${number}`;

export type ImagePage =
  'global' | 'home' | 'shop' | 'category' | 'product' | 'about' | 'where-to-buy' | 'contact';

export interface ImageSlotSpec {
  /** Unique kebab-case id, also emitted as the data-image-slot attribute. */
  id: string;
  /** Which page or surface this slot appears on — groups the generated README. */
  page: ImagePage;
  /** Aspect ratio, must match width/height. */
  ratio: ImageRatio;
  /** Target intrinsic width in px at 1x. Client should supply 2x as well. */
  width: number;
  /** Target intrinsic height in px at 1x. */
  height: number;
  /** Short human label shown inside the placeholder box. */
  label: string;
  /** What the photograph should actually depict. Becomes the photo brief + alt. */
  intent: string;
  /** Eager-load, no lazy attribute. Above-the-fold only. */
  priority?: boolean;
  /** Set this when the real asset lands. Everything else keeps working. */
  src?: string;
  /**
   * Responsive widths available as `/images/<id>-<width>.webp`, written by
   * scripts/import-assets.mjs. ImageSlot turns these into a `srcset` with `w`
   * descriptors so a phone does not download a 1680px hero.
   */
  widths?: number[];
  /** Legacy 2x asset. Prefer `widths`. */
  src2x?: string;
}

/* ==================================================================== *
 * GLOBAL
 * ==================================================================== */
const GLOBAL_SLOTS: ImageSlotSpec[] = [
  {
    id: 'global-og-default',
    page: 'global',
    ratio: '1.91/1',
    width: 1200,
    height: 630,
    label: 'Open Graph default',
    intent:
      'Social share image used when no page-specific OG image exists. Wordmark on a dark ground with two or three sealed displays arranged flat-lay. Leave the right third clear for text overlay.',
  },
  {
    id: 'global-logo-wordmark',
    page: 'global',
    /*
     * Dimensions are the client's supplied lockup after its white background
     * was flood-filled away and the result trimmed — see importLogo() in
     * scripts/import-assets.mjs. Not a round ratio, because a logo must never
     * be resampled to fit a tidier number.
     */
    ratio: '1182/918',
    width: 1182,
    height: 918,
    label: 'PokeBoost logo lockup',
    intent:
      'The brand lockup, supplied by the client. Needs a transparent background: the site chrome is #0B0D12, and the original arrived on solid white. An SVG original would be better than this raster if one exists.',
    src: '/images/logo.webp',
    widths: [120, 240, 1182],
  },
];

/* ==================================================================== *
 * HOME
 * ==================================================================== */
const HOME_SLOTS: ImageSlotSpec[] = [
  {
    id: 'home-hero-primary',
    page: 'home',
    ratio: '16/9',
    width: 1600,
    height: 900,
    label: 'Hero — headline product shot',
    intent:
      'The single most important photograph on the site. Three to five sealed displays stacked and angled under hard directional light on a dark surface, one graded slab leaning in the foreground. Shot dark and moody, warm key light from the upper left to echo the gold accent. Must survive a text overlay on the left third at mobile widths.',
    priority: true,
    src: '/images/home-hero-primary.webp',
    widths: [400, 640, 880, 1200, 1600],
  },

  /* -- Featured categories: asymmetric grid, ratios differ deliberately -- */
  {
    id: 'home-category-displays',
    page: 'home',
    ratio: '16/9',
    width: 1200,
    height: 675,
    label: 'Category tile — Displays',
    intent:
      'Hero tile, spans two rows. A row of sealed booster boxes shot straight on, edges aligned, filling the frame. Dark background, no props.',
    src: '/images/home-category-displays.webp',
    widths: [300, 480, 660, 900, 1200],
  },
  {
    id: 'home-category-etbs',
    page: 'home',
    ratio: '1/1',
    width: 800,
    height: 800,
    label: 'Category tile — Elite Trainer Boxes',
    intent: 'One sealed ETB at a three-quarter angle, centred, dark ground, single soft key light.',
    src: '/images/home-category-etbs.webp',
    widths: [320, 440, 600, 800],
  },
  {
    id: 'home-category-boosters',
    page: 'home',
    ratio: '1/1',
    width: 800,
    height: 800,
    label: 'Category tile — Booster packs',
    intent: 'A loose fan of sealed booster packs overlapping, shot from directly above.',
    src: '/images/home-category-boosters.webp',
    widths: [320, 440, 600, 800],
  },
  {
    id: 'home-category-singles',
    page: 'home',
    ratio: '1/1',
    width: 800,
    height: 800,
    label: 'Category tile — Single cards',
    intent:
      'Three or four sleeved single cards in a slight overlapping stack on a dark mat, shot from above, backs or edges visible rather than character art.',
    src: '/images/home-category-singles.webp',
    widths: [320, 440, 600, 800],
  },
  {
    id: 'home-category-accessories',
    page: 'home',
    ratio: '1/1',
    width: 800,
    height: 800,
    label: 'Category tile — Accessories',
    intent: 'Sleeves, a deck box and a playmat corner arranged as a flat-lay on a dark surface.',
    src: '/images/home-category-accessories.webp',
    widths: [320, 440, 600, 800],
  },
  {
    id: 'home-category-graded',
    page: 'home',
    ratio: '4/5',
    width: 800,
    height: 1000,
    label: 'Category tile — Graded cards',
    intent:
      'Tall tile, spans two rows. Two or three graded slabs standing upright, slightly overlapping, lit so the acrylic catches a highlight down one edge. Label headers must be legible.',
    src: '/images/home-category-graded.webp',
    widths: [320, 440, 600, 800],
  },

  /* -- Where to buy -- */
  {
    id: 'home-wtb-instagram',
    page: 'home',
    ratio: '1/1',
    width: 512,
    height: 512,
    label: 'Instagram glyph',
    intent:
      'The Instagram camera glyph in its gradient, on a transparent ground. Meta publishes this mark for exactly this use — linking to an account — on the condition that it is not recoloured, rotated or stretched, so it is scaled and nothing else. Swap in the file from their brand kit if a licensing question is ever raised.',
    src: '/images/home-wtb-instagram.webp',
    widths: [282, 384, 512],
  },
  {
    id: 'home-wtb-ricardo',
    page: 'home',
    ratio: '1/1',
    width: 512,
    height: 512,
    label: 'Ricardo logo',
    intent:
      "Ricardo's mark — white R on their orange — supplied by the client. It is a filled tile rather than a transparent glyph, so it is rounded to match the card and never sits on another coloured surface. A vector original would sharpen it further.",
    src: '/images/home-wtb-ricardo.webp',
    widths: [282, 384, 512],
  },

  /* -- Instagram grid: nine square tiles, hardcoded until a feed API lands -- */
  ...Array.from({ length: 9 }, (_, i) => ({
    id: `home-instagram-${i + 1}`,
    page: 'home' as const,
    ratio: '1/1' as const,
    width: 600,
    height: 600,
    label: `Instagram tile ${i + 1}`,
    intent:
      'Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.',
    src: `/images/home-instagram-${i + 1}.webp`,
    widths: [330, 450, 600],
  })),
];

/* ==================================================================== *
 * CATEGORY LANDING PAGES — one hero band each
 * ==================================================================== */
const CATEGORY_SHOTS = [
  ['displays', 'Displays', 'Sealed booster boxes lined up in a shallow depth-of-field row.'],
  ['etbs', 'Elite Trainer Boxes', 'Several sealed ETBs stacked at staggered heights.'],
  ['boosters', 'Booster Packs', 'Sealed packs spread in an overlapping arc across the frame.'],
  ['accessories', 'Accessories', 'Sleeves, binders and deck boxes arranged as a wide flat-lay.'],
  ['singles', 'Single Cards', 'Sleeved singles laid out in a loose grid on a dark mat.'],
  ['graded', 'Graded Cards', 'A row of graded slabs standing upright, label headers legible.'],
] as const;

const CATEGORY_SLOTS: ImageSlotSpec[] = CATEGORY_SHOTS.map(([slug, name, shot]) => ({
  id: `category-${slug}-hero`,
  page: 'category' as const,
  ratio: '21/9' as const,
  width: 1680,
  height: 720,
  label: `Category hero — ${name}`,
  intent: `Wide hero band for the ${name} category page. ${shot} Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.`,
  src: `/images/category-${slug}-hero.webp`,
  widths: [420, 672, 924, 1260, 1680],
}));

/* ==================================================================== *
 * ABOUT
 * ==================================================================== */
const ABOUT_SLOTS: ImageSlotSpec[] = [
  {
    id: 'about-story-origin',
    page: 'about',
    ratio: '4/5',
    width: 900,
    height: 1125,
    label: 'About — origin band',
    intent:
      "Personal, not product. The owner's own early collection: a well-thumbed binder open on a table, or childhood cards in a shoebox. Warm, slightly imperfect, natural light. This is the image that makes the brand feel like a person.",
    src: '/images/about-story-origin.webp',
    widths: [360, 495, 675, 900],
  },
  {
    id: 'about-story-sourcing',
    page: 'about',
    ratio: '4/5',
    width: 900,
    height: 1125,
    label: 'About — sourcing band',
    intent:
      'Sealed cases still on the pallet or in shipping cartons, being opened and checked. Shows where stock comes from.',
    src: '/images/about-story-sourcing.webp',
    widths: [360, 495, 675, 900],
  },
  {
    id: 'about-founder-portrait',
    page: 'about',
    ratio: '4/5',
    width: 900,
    height: 1125,
    label: 'About — founder portrait',
    intent:
      'Half-length portrait of the owner in the workspace, holding or standing beside stock. Direct eye contact, natural light, no studio backdrop. Candid beats corporate.',
    src: '/images/about-founder-portrait.webp',
    widths: [360, 495, 675, 900],
  },
  {
    id: 'about-workspace',
    page: 'about',
    ratio: '16/9',
    width: 1400,
    height: 788,
    label: 'About — packing bench',
    intent:
      'The dispatch bench mid-work: mailers, bubble wrap, a stack of orders labelled and ready. Evidence of a real operation.',
    src: '/images/about-workspace.webp',
    widths: [350, 560, 770, 1050, 1400],
  },
];

/* ==================================================================== *
 * WHERE TO BUY
 * ==================================================================== */
const WHERE_TO_BUY_SLOTS: ImageSlotSpec[] = [
  {
    id: 'wtb-instagram-profile',
    page: 'where-to-buy',
    ratio: '16/9',
    width: 1400,
    height: 788,
    label: 'Instagram profile screenshot',
    intent:
      "Screenshot of the client's actual Instagram profile (@poke_.boost), cropped to the bio and the top row of posts. Shows buyers what they will land on and that the account is active.",
  },
  {
    id: 'wtb-ricardo-storefront',
    page: 'where-to-buy',
    ratio: '16/9',
    width: 1400,
    height: 788,
    label: 'Ricardo storefront screenshot',
    intent:
      "Screenshot of the client's actual Ricardo seller page, cropped to listings and rating badge.",
  },
  {
    id: 'wtb-packed-order',
    page: 'where-to-buy',
    ratio: '4/5',
    width: 900,
    height: 1125,
    label: 'Packed order',
    intent:
      'A dispatched order as the buyer receives it: card in a sleeve and toploader, taped into a rigid mailer. Proves the packing standard claimed in the copy.',
    src: '/images/wtb-packed-order.webp',
    widths: [360, 495, 675, 900],
  },
];

/* ==================================================================== *
 * PRODUCT IMAGERY — derived, not hand-written.
 *
 * Every id listed in a product's `imageSlots` becomes a manifest entry here,
 * so adding a product to products.ts automatically adds its photos to the
 * client's asset request list. The per-suffix photo brief lives in
 * PRODUCT_IMAGE_INTENTS in products.ts.
 *
 * Slot ids follow: product-<product id>-<suffix>, e.g. product-p-021-label.
 * ==================================================================== */
export const PRODUCT_SLOTS: ImageSlotSpec[] = products.flatMap((product) =>
  product.imageSlots.map((slotId) => {
    const suffix = slotId.split('-').pop() ?? 'main';
    const brief = PRODUCT_IMAGE_INTENTS[suffix] ?? PRODUCT_IMAGE_INTENTS.main;
    const isSquare = brief.ratio === '1/1';

    return {
      id: slotId,
      page: 'product' as const,
      ratio: brief.ratio,
      width: isSquare ? 900 : 900,
      height: isSquare ? 900 : 1200,
      label: `${product.name} — ${suffix}`,
      intent: `${brief.intent} Product: ${product.name}.`,
    };
  }),
);

/* ==================================================================== *
 * ASSEMBLED MANIFEST
 * ==================================================================== */
export const imageManifest: ImageSlotSpec[] = [
  ...GLOBAL_SLOTS,
  ...HOME_SLOTS,
  ...CATEGORY_SLOTS,
  ...ABOUT_SLOTS,
  ...WHERE_TO_BUY_SLOTS,
  ...PRODUCT_SLOTS,
];

const bySlotId = new Map(imageManifest.map((entry) => [entry.id, entry]));

/** Look up a slot spec by id. Returns undefined for unknown ids. */
export function getImageSlot(id: string): ImageSlotSpec | undefined {
  return bySlotId.get(id);
}

/**
 * Spread-ready props for <ImageSlot />.
 *
 * Usage: <ImageSlot {...slot('home-hero-primary')} />
 *
 * This keeps the manifest authoritative while <ImageSlot /> keeps the explicit
 * prop interface from the brief. Unknown ids fail loudly in dev and degrade to
 * a labelled box in production rather than throwing at a user.
 */
export function slot(id: string) {
  const spec = getImageSlot(id);

  if (!spec) {
    if (import.meta.env?.DEV) {
      throw new Error(
        `[imageManifest] Unknown image slot "${id}". Add it to src/data/imageManifest.ts.`,
      );
    }
    return { id, ratio: '16/9' as ImageRatio, label: id, width: 1200, height: 675 };
  }

  return {
    id: spec.id,
    ratio: spec.ratio,
    label: spec.label,
    intent: spec.intent,
    width: spec.width,
    height: spec.height,
    priority: spec.priority,
    src: spec.src,
    src2x: spec.src2x,
    widths: spec.widths,
  };
}

/** Manifest entries grouped by page, in declaration order. Used by the generator. */
export function groupManifestByPage(): Record<string, ImageSlotSpec[]> {
  return imageManifest.reduce<Record<string, ImageSlotSpec[]>>((acc, entry) => {
    (acc[entry.page] ??= []).push(entry);
    return acc;
  }, {});
}

/* -- Dev-time integrity checks. Cheap, and they catch manifest drift early. --
   `import.meta.env` is optional-chained so the build-time asset generator can
   import this module directly under plain Node, where it is undefined. */
if (import.meta.env?.DEV) {
  const seen = new Set<string>();
  for (const entry of imageManifest) {
    if (seen.has(entry.id)) {
      console.error(`[imageManifest] Duplicate slot id: "${entry.id}"`);
    }
    seen.add(entry.id);

    const [rw, rh] = entry.ratio.split('/').map(Number);
    if (Math.abs(entry.width / entry.height - rw / rh) > 0.02) {
      console.error(
        `[imageManifest] "${entry.id}" ratio ${entry.ratio} does not match ${entry.width}x${entry.height}.`,
      );
    }
  }
}
