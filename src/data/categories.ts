/**
 * Product categories.
 *
 * Six categories, fixed. The client's technical colleague can reorder them via
 * `sortOrder`, but adding a seventh means adding a hero image slot to
 * imageManifest.ts too — see the note on `heroImageSlot`.
 *
 * COPY LIVES IN THE LOCALE FILES, NOT HERE.
 *
 * `name`, `blurb`, `description` and every subcategory `label` below are the
 * English source of record — useful for reading the file, and what the
 * generated docs quote. What actually renders comes from `en/de/fr.json`:
 *
 *   categories.<slug>                  → name
 *   categoryCopy.<slug>.blurb          → blurb
 *   categoryCopy.<slug>.description    → description
 *   categoryCopy.<slug>.subs.<sub.id>  → subcategory label
 *
 * This was not always true. The blurbs and subcategory labels used to render
 * straight from this file, so a French visitor got a correctly translated nav
 * wrapped around hardcoded English category copy — exactly what the client
 * reported in review. If you add a category or a subcategory here, add its
 * keys to all three locale files or it will regress the same way.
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

export interface Subcategory {
  /**
   * Stable, locale-independent id. Used as the `categoryCopy.*.subs` key and as
   * the `?sub=` URL value, so a shared link means the same thing in every
   * language. Never translate this.
   */
  id: string;
  /** English source of record. The UI reads the locale files — see the header. */
  label: string;
  setCodes?: string[];
}

export interface Category {
  slug: CategorySlug;
  /** English source of record. The UI reads `categories.<slug>`. */
  name: string;
  /** One line, used on tiles and in the mega menu. Rendered via locale. */
  blurb: string;
  /** Longer copy for the category landing page hero. Rendered via locale. */
  description: string;
  /** Id into src/data/imageManifest.ts. */
  heroImageSlot: string;
  /** Id of the tile image used in the homepage category grid. */
  tileImageSlot: string;
  sortOrder: number;
  /** Mega-menu subcategories. Third level is card language, added by the nav. */
  subcategories: Subcategory[];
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
      { id: 'mega-evolution', label: 'Mega Evolution', setCodes: ['M02', 'M01'] },
      {
        id: 'scarlet-violet',
        label: 'Scarlet & Violet',
        setCodes: ['SV10', 'SV09', 'SV08', 'SV07'],
      },
      { id: 'sword-shield', label: 'Sword & Shield', setCodes: ['SWSH12', 'SWSH07'] },
      { id: 'vintage', label: 'Vintage & sealed older' },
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
      { id: 'mega-evolution', label: 'Mega Evolution', setCodes: ['M02', 'M01'] },
      {
        id: 'scarlet-violet',
        label: 'Scarlet & Violet',
        setCodes: ['SV10', 'SV09', 'SV08', 'SV07'],
      },
      { id: 'sword-shield', label: 'Sword & Shield', setCodes: ['SWSH12', 'SWSH07'] },
      { id: 'vintage', label: 'Vintage & sealed older' },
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
      { id: 'mega-evolution', label: 'Mega Evolution', setCodes: ['M02', 'M01'] },
      {
        id: 'scarlet-violet',
        label: 'Scarlet & Violet',
        setCodes: ['SV10', 'SV09', 'SV08', 'SV07'],
      },
      { id: 'sword-shield', label: 'Sword & Shield', setCodes: ['SWSH12', 'SWSH07'] },
      { id: 'vintage', label: 'Vintage & sealed older' },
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
      { id: 'mega-evolution', label: 'Mega Evolution', setCodes: ['M02', 'M01'] },
      {
        id: 'scarlet-violet',
        label: 'Scarlet & Violet',
        setCodes: ['SV10', 'SV09', 'SV08', 'SV07'],
      },
      { id: 'sword-shield', label: 'Sword & Shield', setCodes: ['SWSH12', 'SWSH07'] },
      { id: 'vintage', label: 'Vintage & sealed older' },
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
      { id: 'psa', label: 'PSA' },
      { id: 'bgs', label: 'BGS' },
      { id: 'pca', label: 'PCA' },
      { id: 'ccc', label: 'CCC' },
      { id: 'collect-aura', label: 'Collect Aura' },
      { id: 'other', label: 'Other' },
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
      { id: 'sleeves', label: 'Sleeves' },
      { id: 'toploaders', label: 'Toploaders' },
      { id: 'sealed-protection', label: 'Sealed protection' },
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
