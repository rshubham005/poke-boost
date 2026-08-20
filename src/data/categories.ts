/**
 * Product categories.
 *
 * Six categories, fixed. The client's technical colleague can reorder them via
 * `sortOrder` and reword the copy, but adding a seventh means adding a hero
 * image slot to imageManifest.ts too — see the note on `heroImageSlot`.
 */

export const CATEGORY_SLUGS = [
  'displays',
  'etbs',
  'boosters',
  'singles',
  'graded',
  'accessories',
] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export interface Category {
  slug: CategorySlug;
  /** English name. The UI reads `categories.<slug>` from the locale files. */
  name: string;
  /** One line, used on tiles and as the category page lede. */
  blurb: string;
  /** Longer copy for the category landing page hero. */
  description: string;
  /** Id into src/data/imageManifest.ts. */
  heroImageSlot: string;
  /** Id of the tile image used in the homepage category grid. */
  tileImageSlot: string;
  sortOrder: number;
  /** Mega-menu subcategories. Third level is card language, added by the nav. */
  subcategories: { label: string; setCodes?: string[] }[];
}

export const categories: Category[] = [
  {
    slug: 'displays',
    name: 'Displays',
    blurb: 'Sealed booster boxes, 36 packs, straight from distribution.',
    description:
      'Full sealed display boxes — 36 booster packs, factory sealed, never resealed. Stocked in English, German, French and Japanese where the print run allows. Displays are the most cost-effective way to open a set and the most reliable thing to hold sealed.',
    heroImageSlot: 'category-displays-hero',
    tileImageSlot: 'home-category-displays',
    sortOrder: 1,
    subcategories: [
      { label: 'Scarlet & Violet', setCodes: ['SV10', 'SV09', 'SV08', 'SV07'] },
      { label: 'Sword & Shield', setCodes: ['SWSH12', 'SWSH07'] },
      { label: 'Japanese sets', setCodes: ['M02', 'SV9a'] },
      { label: 'Older & sealed vintage' },
    ],
  },
  {
    slug: 'etbs',
    name: 'Elite Trainer Boxes',
    blurb: 'ETBs with sleeves, dice and dividers. Good sealed, better opened.',
    description:
      'Elite Trainer Boxes bundle nine booster packs with sleeves, dice, damage counters and a storage box. They hold value well sealed and they are the friendliest entry point if you are building rather than investing.',
    heroImageSlot: 'category-etbs-hero',
    tileImageSlot: 'home-category-etbs',
    sortOrder: 2,
    subcategories: [
      { label: 'Standard ETBs' },
      { label: 'Pokémon Center exclusives' },
      { label: 'Japanese gift boxes' },
    ],
  },
  {
    slug: 'boosters',
    name: 'Booster Packs',
    blurb: 'Single packs and bundles. Pulled from sealed displays, never loose stock.',
    description:
      'Individual booster packs and multi-pack bundles. Every pack we list comes out of a display we opened ourselves, so weight and seal are what they should be. We do not buy loose packs from third parties.',
    heroImageSlot: 'category-boosters-hero',
    tileImageSlot: 'home-category-boosters',
    sortOrder: 3,
    subcategories: [
      { label: 'Single packs' },
      { label: 'Booster bundles' },
      { label: 'Japanese packs' },
    ],
  },
  {
    slug: 'singles',
    name: 'Single Cards',
    blurb: 'Raw singles, condition-graded by hand against a published standard.',
    description:
      'Raw single cards, checked under a loupe and graded against our own published condition scale before listing. Every single ships sleeved and in a toploader. If a card is borderline between two grades we list the lower one.',
    heroImageSlot: 'category-singles-hero',
    tileImageSlot: 'home-category-singles',
    sortOrder: 4,
    subcategories: [
      { label: 'Chase & alt art' },
      { label: 'Ex & V cards' },
      { label: 'Trainer gallery' },
      { label: 'Japanese singles' },
    ],
  },
  {
    slug: 'graded',
    name: 'Graded Cards',
    blurb: 'PSA, BGS, CGC and ACE slabs with verifiable cert numbers.',
    description:
      'Professionally graded cards in sealed acrylic. Every cert number listed here can be checked on the grader’s own population database before you buy — we publish it up front rather than on request.',
    heroImageSlot: 'category-graded-hero',
    tileImageSlot: 'home-category-graded',
    sortOrder: 5,
    subcategories: [
      { label: 'PSA' },
      { label: 'BGS' },
      { label: 'CGC' },
      { label: 'ACE' },
      { label: 'Gem Mint 10 only' },
    ],
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    blurb: 'Sleeves, toploaders, binders and acrylic cases for sealed product.',
    description:
      'Storage and protection. Sleeves, toploaders, semi-rigid holders, binders and acrylic display cases sized for sealed booster boxes and ETBs. Nothing exotic — just the things we use ourselves.',
    heroImageSlot: 'category-accessories-hero',
    tileImageSlot: 'home-category-accessories',
    sortOrder: 6,
    subcategories: [
      { label: 'Sleeves' },
      { label: 'Toploaders & holders' },
      { label: 'Binders' },
      { label: 'Acrylic cases' },
    ],
  },
];

const bySlug = new Map(categories.map((category) => [category.slug, category]));

export function getCategory(slug: string): Category | undefined {
  return bySlug.get(slug as CategorySlug);
}

export function isCategorySlug(value: string): value is CategorySlug {
  return bySlug.has(value as CategorySlug);
}

/** Categories in display order. */
export const sortedCategories = [...categories].sort((a, b) => a.sortOrder - b.sortOrder);
