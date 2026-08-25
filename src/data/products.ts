import type { CategorySlug } from './categories';

/**
 * PRODUCT CATALOGUE
 *
 * File-based, typed, no CMS. This is the file the client's technical colleague
 * edits to add or retire stock.
 *
 * Adding a product:
 *   1. Copy an existing entry and give it a unique `id` and `slug`.
 *   2. List its image slot ids in `imageSlots`. They are generated into the
 *      image manifest automatically (see PRODUCT_IMAGE_INTENTS below), so the
 *      new photos appear in public/images/README.md on the next build.
 *   3. Give it a ricardoUrl. A product without one has no way to be bought
 *      and will fail the dev-time check at the bottom of this file.
 *
 * There is deliberately no `stockCount`. This site does not hold inventory
 * state — Ricardo is the source of truth for what is actually
 * available, and a stale number here would be worse than no number.
 */

export type CardLanguage = 'EN' | 'DE' | 'FR' | 'JP' | 'IT' | 'ES';

export type Availability = 'in-stock' | 'low-stock' | 'sold-out' | 'pre-order' | 'restocking';

export type GradingCompany = 'PSA' | 'BGS' | 'CGC' | 'ACE';

export interface Grading {
  company: GradingCompany;
  /** Kept as a string: BGS uses 9.5, ACE uses 10, PSA uses 10. */
  grade: string;
  /** Publicly verifiable on the grader's population database. */
  certNumber?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  setName?: string;
  /** Printed set code — "SV10", "M02". Rendered in mono as an identifier. */
  setCode?: string;
  language?: CardLanguage;
  priceCHF: number;
  /** Original price. Renders a strikethrough and a savings badge. */
  comparePriceCHF?: number;
  availability: Availability;
  featured?: boolean;
  isNew?: boolean;
  /** Ranking for the "best sellers" rail. Lower is higher. */
  bestSellerRank?: number;
  /** Ids into src/data/imageManifest.ts. First one is the card image. */
  imageSlots: string[];
  shortDescription: string;
  /** Supports basic markdown: paragraphs, **bold**, and - bullet lists. */
  description: string;
  specs?: Record<string, string>;
  /** Graded cards only. */
  grading?: Grading;
  /**
   * Outbound link to the Ricardo listing. Required — a product with no link
   * cannot be bought anywhere, and the dev-time check at the bottom of this
   * file will say so.
   *
   * Ricardo is the only storefront since the client dropped Cardmarket in
   * review. Point this at the individual listing where you can; the shop URL
   * is a placeholder that at least lands the buyer in the right place.
   */
  ricardoUrl: string;
  /** ISO date, used for "newest" sorting. */
  addedAt: string;
}

/* ==================================================================== *
 * Shared copy fragments — keeps the entries below readable.
 * ==================================================================== */

const SEALED_NOTE =
  'Factory sealed and stored upright in a climate-stable room, away from light. Never resealed, never a returned unit.';

const SINGLE_NOTE =
  'Checked under a loupe against our published condition scale before listing. Ships sleeved, in a toploader, inside a rigid mailer.';

const SLAB_NOTE =
  'The certification number above can be verified on the grader’s own population database before you buy. The slab ships in a protective sleeve inside a double-boxed mailer.';

/* ==================================================================== *
 * CATALOGUE — 28 products across six categories.
 *
 * Placeholder data. Prices, set codes and cert numbers are realistic in shape
 * but are NOT real listings — every entry must be replaced or confirmed by the
 * client before launch.
 * ==================================================================== */

export const products: Product[] = [
  /* ---------------------------------------------------------------- *
   * DISPLAYS
   * ---------------------------------------------------------------- */
  {
    id: 'p-001',
    slug: 'destined-rivals-display-box-sv10-de',
    name: 'Pokémon Destined Rivals Display Box (SV10) — German',
    category: 'displays',
    setName: 'Destined Rivals',
    setCode: 'SV10',
    language: 'DE',
    priceCHF: 289,
    comparePriceCHF: 329,
    availability: 'in-stock',
    featured: true,
    isNew: true,
    bestSellerRank: 1,
    imageSlots: ['product-p-001-main', 'product-p-001-alt', 'product-p-001-detail'],
    shortDescription: '36 sealed booster packs. German print run, first wave from distribution.',
    description: `A full sealed display of Destined Rivals in German — 36 boosters, factory sealed.

${SEALED_NOTE}

German print runs for Scarlet & Violet sets are consistently smaller than the English equivalents, which is why the sealed German displays tend to hold their price better over a two to three year horizon. We stock them when distribution allows.

- 36 booster packs, 10 cards each
- German language print
- Factory sealed case-fresh display`,
    specs: {
      Contents: '36 booster packs',
      'Cards per pack': '10',
      Language: 'German',
      'Set code': 'SV10',
      Condition: 'Factory sealed',
      Weight: '≈ 520 g',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-14',
  },
  {
    id: 'p-002',
    slug: 'journey-together-display-box-sv09-en',
    name: 'Pokémon Journey Together Display Box (SV09) — English',
    category: 'displays',
    setName: 'Journey Together',
    setCode: 'SV09',
    language: 'EN',
    priceCHF: 249,
    availability: 'in-stock',
    featured: true,
    bestSellerRank: 2,
    imageSlots: ['product-p-002-main', 'product-p-002-alt'],
    shortDescription: '36 sealed packs, English print. The most-opened set of the current block.',
    description: `English sealed display of Journey Together. 36 boosters, factory sealed.

${SEALED_NOTE}

This is the set most people are opening right now, so raw singles are plentiful and cheap — which makes the display better value opened than held, unless you are buying several.`,
    specs: {
      Contents: '36 booster packs',
      'Cards per pack': '10',
      Language: 'English',
      'Set code': 'SV09',
      Condition: 'Factory sealed',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-02',
  },
  {
    id: 'p-003',
    slug: 'surging-sparks-display-box-sv08-fr',
    name: 'Pokémon Surging Sparks Display Box (SV08) — French',
    category: 'displays',
    setName: 'Surging Sparks',
    setCode: 'SV08',
    language: 'FR',
    priceCHF: 265,
    availability: 'low-stock',
    imageSlots: ['product-p-003-main', 'product-p-003-alt'],
    shortDescription: 'French print run. Scarce in Switzerland outside Romandie.',
    description: `Sealed French display of Surging Sparks — 36 boosters.

${SEALED_NOTE}

French sealed product is genuinely hard to find in the German-speaking cantons. We bring it in for collectors who want the Romandie print rather than the English one.`,
    specs: {
      Contents: '36 booster packs',
      Language: 'French',
      'Set code': 'SV08',
      Condition: 'Factory sealed',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-07-21',
  },
  {
    id: 'p-004',
    slug: 'mega-brave-display-box-m02-jp',
    name: 'Pokémon Mega Brave Display Box (M02) — Japanese',
    category: 'displays',
    setName: 'Mega Brave',
    setCode: 'M02',
    language: 'JP',
    priceCHF: 179,
    availability: 'in-stock',
    featured: true,
    isNew: true,
    bestSellerRank: 3,
    imageSlots: ['product-p-004-main', 'product-p-004-alt', 'product-p-004-detail'],
    shortDescription: '30 sealed packs, Japanese print. Higher pull rates than Western sets.',
    description: `Japanese sealed display of Mega Brave — 30 boosters of 5 cards.

${SEALED_NOTE}

Japanese displays hold fewer packs than Western ones but the pull rates are considerably better, and the print quality on the chase cards is why most graded Japanese singles score higher than their English counterparts.`,
    specs: {
      Contents: '30 booster packs',
      'Cards per pack': '5',
      Language: 'Japanese',
      'Set code': 'M02',
      Condition: 'Factory sealed',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-16',
  },
  {
    id: 'p-005',
    slug: 'stellar-crown-display-box-sv07-en',
    name: 'Pokémon Stellar Crown Display Box (SV07) — English',
    category: 'displays',
    setName: 'Stellar Crown',
    setCode: 'SV07',
    language: 'EN',
    priceCHF: 235,
    comparePriceCHF: 259,
    availability: 'restocking',
    imageSlots: ['product-p-005-main'],
    shortDescription: 'Sealed English display. Next delivery expected within two weeks.',
    description: `Sealed English display of Stellar Crown.

${SEALED_NOTE}

Currently between deliveries. Follow us on Instagram — restocks are posted there first, and the Ricardo listing goes up again the moment stock lands.`,
    specs: {
      Contents: '36 booster packs',
      Language: 'English',
      'Set code': 'SV07',
      Condition: 'Factory sealed',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-06-30',
  },
  {
    id: 'p-006',
    slug: 'crown-zenith-display-box-swsh125-de',
    name: 'Pokémon Crown Zenith Display Box (SWSH12.5) — German',
    category: 'displays',
    setName: 'Crown Zenith',
    setCode: 'SWSH12.5',
    language: 'DE',
    priceCHF: 419,
    availability: 'sold-out',
    imageSlots: ['product-p-006-main', 'product-p-006-alt'],
    shortDescription: 'Out of print. German sealed display, no longer in distribution.',
    description: `Sealed German display of Crown Zenith — out of print since 2024.

${SEALED_NOTE}

Crown Zenith is no longer produced, so every sealed display in circulation is secondary market. We list them when we find one at a defensible price, which is not often.`,
    specs: {
      Contents: '36 booster packs',
      Language: 'German',
      'Set code': 'SWSH12.5',
      Condition: 'Factory sealed',
      Status: 'Out of print',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-05-11',
  },

  /* ---------------------------------------------------------------- *
   * ELITE TRAINER BOXES
   * ---------------------------------------------------------------- */
  {
    id: 'p-007',
    slug: 'destined-rivals-elite-trainer-box-sv10-en',
    name: 'Pokémon Destined Rivals Elite Trainer Box (SV10) — English',
    category: 'etbs',
    setName: 'Destined Rivals',
    setCode: 'SV10',
    language: 'EN',
    priceCHF: 59,
    availability: 'in-stock',
    featured: true,
    isNew: true,
    bestSellerRank: 4,
    imageSlots: ['product-p-007-main', 'product-p-007-alt'],
    shortDescription: '9 packs, 65 sleeves, dice and dividers in a rigid storage box.',
    description: `The English Elite Trainer Box for Destined Rivals.

${SEALED_NOTE}

An ETB is the friendliest way into a set: nine packs plus everything you need to actually protect and sort what you pull. The box itself is genuinely useful storage afterwards.

- 9 booster packs
- 65 card sleeves
- 45 energy cards, 6 damage-counter dice
- Rigid storage box with dividers`,
    specs: {
      Contents: '9 booster packs + accessories',
      Sleeves: '65',
      Language: 'English',
      'Set code': 'SV10',
      Condition: 'Factory sealed',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-14',
  },
  {
    id: 'p-008',
    slug: 'journey-together-elite-trainer-box-sv09-de',
    name: 'Pokémon Journey Together Elite Trainer Box (SV09) — German',
    category: 'etbs',
    setName: 'Journey Together',
    setCode: 'SV09',
    language: 'DE',
    priceCHF: 62,
    comparePriceCHF: 69,
    availability: 'in-stock',
    imageSlots: ['product-p-008-main', 'product-p-008-alt'],
    shortDescription: 'German ETB. Nine packs plus sleeves, dice and storage.',
    description: `German-language Elite Trainer Box for Journey Together.

${SEALED_NOTE}`,
    specs: {
      Contents: '9 booster packs + accessories',
      Sleeves: '65',
      Language: 'German',
      'Set code': 'SV09',
      Condition: 'Factory sealed',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-04',
  },
  {
    id: 'p-009',
    slug: 'surging-sparks-elite-trainer-box-sv08-en',
    name: 'Pokémon Surging Sparks Elite Trainer Box (SV08) — English',
    category: 'etbs',
    setName: 'Surging Sparks',
    setCode: 'SV08',
    language: 'EN',
    priceCHF: 55,
    availability: 'low-stock',
    imageSlots: ['product-p-009-main'],
    shortDescription: 'Two left. English ETB, sealed.',
    description: `English Elite Trainer Box for Surging Sparks.

${SEALED_NOTE}`,
    specs: {
      Contents: '9 booster packs + accessories',
      Language: 'English',
      'Set code': 'SV08',
      Condition: 'Factory sealed',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-07-18',
  },
  {
    id: 'p-010',
    slug: 'terastal-festival-gift-box-sv8a-jp',
    name: 'Pokémon Terastal Festival Gift Box (SV8a) — Japanese',
    category: 'etbs',
    setName: 'Terastal Festival',
    setCode: 'SV8a',
    language: 'JP',
    priceCHF: 89,
    availability: 'pre-order',
    isNew: true,
    imageSlots: ['product-p-010-main', 'product-p-010-alt'],
    shortDescription: 'Japanese gift box. Pre-order, ships on release.',
    description: `Japanese gift box for Terastal Festival — the JP equivalent of an ETB, with a different accessory mix.

Pre-order. Payment is taken by Ricardo at the point of order and we dispatch within 48 hours of the Swiss release date. If the release slips, you can cancel through Ricardo for a full refund.`,
    specs: {
      Contents: 'Sealed packs + promo + accessories',
      Language: 'Japanese',
      'Set code': 'SV8a',
      Condition: 'Factory sealed',
      Availability: 'Pre-order',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-18',
  },

  /* ---------------------------------------------------------------- *
   * BOOSTER PACKS
   * ---------------------------------------------------------------- */
  {
    id: 'p-011',
    slug: 'destined-rivals-booster-pack-sv10-en',
    name: 'Pokémon Destined Rivals Booster Pack (SV10) — English',
    category: 'boosters',
    setName: 'Destined Rivals',
    setCode: 'SV10',
    language: 'EN',
    priceCHF: 8.5,
    availability: 'in-stock',
    imageSlots: ['product-p-011-main'],
    shortDescription: 'Single sealed pack, pulled from a display we opened ourselves.',
    description: `A single sealed booster pack of Destined Rivals.

Every loose pack we sell comes out of a sealed display we opened in-house. We do not buy loose packs on the secondary market, because weight-checked and resealed packs are a real problem and there is no way to verify a pack you did not open the box for yourself.`,
    specs: {
      Contents: '10 cards',
      Language: 'English',
      'Set code': 'SV10',
      Source: 'Opened in-house from a sealed display',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-14',
  },
  {
    id: 'p-012',
    slug: 'destined-rivals-booster-bundle-6-sv10-de',
    name: 'Pokémon Destined Rivals Booster Bundle, 6 packs (SV10) — German',
    category: 'boosters',
    setName: 'Destined Rivals',
    setCode: 'SV10',
    language: 'DE',
    priceCHF: 48,
    comparePriceCHF: 54,
    availability: 'in-stock',
    featured: true,
    bestSellerRank: 5,
    imageSlots: ['product-p-012-main', 'product-p-012-alt'],
    shortDescription: 'Six German packs, bundled. Cheaper per pack than buying singly.',
    description: `Six sealed German booster packs of Destined Rivals.

Same in-house sourcing as our single packs — these come from displays we opened. Buying six together works out cheaper per pack than six separate purchases.`,
    specs: {
      Contents: '6 booster packs',
      Language: 'German',
      'Set code': 'SV10',
      'Price per pack': 'CHF 8.00',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-15',
  },
  {
    id: 'p-013',
    slug: 'mega-brave-booster-pack-m02-jp',
    name: 'Pokémon Mega Brave Booster Pack (M02) — Japanese',
    category: 'boosters',
    setName: 'Mega Brave',
    setCode: 'M02',
    language: 'JP',
    priceCHF: 6.5,
    availability: 'in-stock',
    isNew: true,
    imageSlots: ['product-p-013-main'],
    shortDescription: 'Single Japanese pack. Five cards, better pull rates than Western packs.',
    description: `A single sealed Japanese booster pack of Mega Brave.

Five cards rather than ten, but the odds of hitting a chase card are meaningfully better than in a Western pack, and the card stock is noticeably heavier.`,
    specs: {
      Contents: '5 cards',
      Language: 'Japanese',
      'Set code': 'M02',
      Source: 'Opened in-house from a sealed display',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-16',
  },
  {
    id: 'p-014',
    slug: 'journey-together-booster-bundle-12-sv09-en',
    name: 'Pokémon Journey Together Booster Bundle, 12 packs (SV09) — English',
    category: 'boosters',
    setName: 'Journey Together',
    setCode: 'SV09',
    language: 'EN',
    priceCHF: 92,
    availability: 'low-stock',
    imageSlots: ['product-p-014-main'],
    shortDescription: 'Twelve English packs — a third of a display, at display pricing.',
    description: `Twelve sealed English booster packs of Journey Together.

A third of a display. Sensible if you want a real shot at the set list without committing to a full box.`,
    specs: {
      Contents: '12 booster packs',
      Language: 'English',
      'Set code': 'SV09',
      'Price per pack': 'CHF 7.67',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-03',
  },

  /* ---------------------------------------------------------------- *
   * SINGLE CARDS
   * ---------------------------------------------------------------- */
  {
    id: 'p-015',
    slug: 'charizard-ex-special-illustration-rare-sv03-en',
    name: 'Charizard ex Special Illustration Rare (SV03) — English',
    category: 'singles',
    setName: 'Obsidian Flames',
    setCode: 'SV03',
    language: 'EN',
    priceCHF: 189,
    comparePriceCHF: 215,
    availability: 'in-stock',
    featured: true,
    bestSellerRank: 6,
    imageSlots: ['product-p-015-main', 'product-p-015-back', 'product-p-015-detail'],
    shortDescription: 'Near Mint. Centred, sharp corners, one faint edge whitening on the back.',
    description: `Special Illustration Rare Charizard ex from Obsidian Flames.

${SINGLE_NOTE}

**Our condition assessment:** Near Mint. Front is clean with strong centring, roughly 55/45 left to right. Corners are sharp under magnification. There is one faint spot of edge whitening on the reverse, bottom edge, visible under angled light — photographed in the third image so you can judge it yourself.

If you are buying this to submit for grading, we would expect a 9 rather than a 10 on the back edge alone.`,
    specs: {
      Condition: 'Near Mint',
      Centring: '55/45 L-R, 50/50 T-B',
      Language: 'English',
      'Set code': 'SV03',
      Rarity: 'Special Illustration Rare',
      Graded: 'No — raw',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-07-29',
  },
  {
    id: 'p-016',
    slug: 'pikachu-ex-alt-art-sv08-jp',
    name: 'Pikachu ex Alternate Art (SV08) — Japanese',
    category: 'singles',
    setName: 'Surging Sparks',
    setCode: 'SV08',
    language: 'JP',
    priceCHF: 142,
    availability: 'in-stock',
    imageSlots: ['product-p-016-main', 'product-p-016-back'],
    shortDescription: 'Mint. Japanese print, no visible flaws under magnification.',
    description: `Japanese alternate art Pikachu ex from Surging Sparks.

${SINGLE_NOTE}

**Our condition assessment:** Mint. No whitening on any edge, corners sharp, surface clean under angled light. Centring is close to 50/50 on both axes. This is a genuine grading candidate.`,
    specs: {
      Condition: 'Mint',
      Centring: '50/50 L-R, 52/48 T-B',
      Language: 'Japanese',
      'Set code': 'SV08',
      Rarity: 'Alternate Art',
      Graded: 'No — raw',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-07',
  },
  {
    id: 'p-017',
    slug: 'umbreon-vmax-alt-art-swsh07-de',
    name: 'Umbreon VMAX Alternate Art (SWSH07) — German',
    category: 'singles',
    setName: 'Evolving Skies',
    setCode: 'SWSH07',
    language: 'DE',
    priceCHF: 1180,
    availability: 'low-stock',
    featured: true,
    imageSlots: ['product-p-017-main', 'product-p-017-back', 'product-p-017-detail'],
    shortDescription: 'Near Mint. The German print of the most sought-after card of the era.',
    description: `German-language alternate art Umbreon VMAX from Evolving Skies — the "Moonbreon".

${SINGLE_NOTE}

**Our condition assessment:** Near Mint. Light silvering on two back corners, front is clean. Centring 60/40 left to right, which is typical for this print run and is the single most common reason this card fails to grade a 10.

German copies trade at a premium to English because the print run was substantially smaller.`,
    specs: {
      Condition: 'Near Mint',
      Centring: '60/40 L-R',
      Language: 'German',
      'Set code': 'SWSH07',
      Rarity: 'Alternate Art Secret',
      Graded: 'No — raw',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-06-19',
  },
  {
    id: 'p-018',
    slug: 'gardevoir-ex-special-illustration-sv04-fr',
    name: 'Gardevoir ex Special Illustration Rare (SV04) — French',
    category: 'singles',
    setName: 'Paradox Rift',
    setCode: 'SV04',
    language: 'FR',
    priceCHF: 74,
    availability: 'in-stock',
    imageSlots: ['product-p-018-main', 'product-p-018-back'],
    shortDescription: 'Near Mint. French print, uncommon outside Romandie.',
    description: `French Special Illustration Rare Gardevoir ex from Paradox Rift.

${SINGLE_NOTE}

**Our condition assessment:** Near Mint. Minor edge wear along the top edge of the reverse. Front clean.`,
    specs: {
      Condition: 'Near Mint',
      Language: 'French',
      'Set code': 'SV04',
      Rarity: 'Special Illustration Rare',
      Graded: 'No — raw',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-07-11',
  },
  {
    id: 'p-019',
    slug: 'mew-ex-full-art-sv035-it',
    name: 'Mew ex Full Art (SV03.5) — Italian',
    category: 'singles',
    setName: '151',
    setCode: 'SV03.5',
    language: 'IT',
    priceCHF: 68,
    availability: 'sold-out',
    imageSlots: ['product-p-019-main'],
    shortDescription: 'Sold. Italian print — we can source another on request.',
    description: `Italian Full Art Mew ex from the 151 set.

This one has sold. Italian print runs are small and we do not stock them regularly, but we can usually source a specific card within two to three weeks — use the enquiry link and tell us the condition you are after.`,
    specs: {
      Condition: 'Near Mint',
      Language: 'Italian',
      'Set code': 'SV03.5',
      Rarity: 'Full Art',
      Graded: 'No — raw',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-05-30',
  },
  {
    id: 'p-020',
    slug: 'iron-valiant-ex-full-art-sv05-es',
    name: 'Iron Valiant ex Full Art (SV05) — Spanish',
    category: 'singles',
    setName: 'Temporal Forces',
    setCode: 'SV05',
    language: 'ES',
    priceCHF: 39,
    availability: 'in-stock',
    imageSlots: ['product-p-020-main', 'product-p-020-back'],
    shortDescription: 'Near Mint. Spanish print, rarely stocked in Switzerland.',
    description: `Spanish Full Art Iron Valiant ex from Temporal Forces.

${SINGLE_NOTE}

**Our condition assessment:** Near Mint, no notable flaws.`,
    specs: {
      Condition: 'Near Mint',
      Language: 'Spanish',
      'Set code': 'SV05',
      Rarity: 'Full Art',
      Graded: 'No — raw',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-07-02',
  },

  /* ---------------------------------------------------------------- *
   * GRADED CARDS — the slab treatment lives here
   * ---------------------------------------------------------------- */
  {
    id: 'p-021',
    slug: 'psa-10-charizard-ex-special-illustration-sv03-en',
    name: 'Charizard ex Special Illustration Rare (SV03) — PSA 10',
    category: 'graded',
    setName: 'Obsidian Flames',
    setCode: 'SV03',
    language: 'EN',
    priceCHF: 690,
    comparePriceCHF: 749,
    availability: 'in-stock',
    featured: true,
    isNew: true,
    imageSlots: ['product-p-021-main', 'product-p-021-back', 'product-p-021-label'],
    shortDescription: 'PSA Gem Mint 10. Cert verifiable on PSA’s population report.',
    description: `Charizard ex Special Illustration Rare, graded PSA 10 Gem Mint.

${SLAB_NOTE}

Submitted by us in a bulk order rather than bought pre-slabbed, so we know the card's history from pack to slab.`,
    specs: {
      Grader: 'PSA',
      Grade: '10 — Gem Mint',
      Language: 'English',
      'Set code': 'SV03',
      'Slab condition': 'No scratches, no cracks',
      Submitted: 'By PokéBoost',
    },
    grading: { company: 'PSA', grade: '10', certNumber: '84120977' },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-12',
  },
  {
    id: 'p-022',
    slug: 'bgs-95-umbreon-vmax-alt-art-swsh07-en',
    name: 'Umbreon VMAX Alternate Art (SWSH07) — BGS 9.5',
    category: 'graded',
    setName: 'Evolving Skies',
    setCode: 'SWSH07',
    language: 'EN',
    priceCHF: 2450,
    availability: 'in-stock',
    featured: true,
    imageSlots: ['product-p-022-main', 'product-p-022-back', 'product-p-022-label'],
    shortDescription: 'BGS 9.5 Gem Mint with 10 subgrades on centring and corners.',
    description: `Alternate art Umbreon VMAX, graded BGS 9.5 Gem Mint.

${SLAB_NOTE}

**Subgrades:** Centring 10, Corners 10, Edges 9.5, Surface 9. The surface subgrade is what kept this from a black label — there is a single print line visible under direct light, photographed in the detail image.`,
    specs: {
      Grader: 'BGS',
      Grade: '9.5 — Gem Mint',
      Centring: '10',
      Corners: '10',
      Edges: '9.5',
      Surface: '9',
      Language: 'English',
      'Set code': 'SWSH07',
    },
    grading: { company: 'BGS', grade: '9.5', certNumber: '0016284471' },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-07-25',
  },
  {
    id: 'p-023',
    slug: 'cgc-10-pikachu-ex-alt-art-sv08-jp',
    name: 'Pikachu ex Alternate Art (SV08) — CGC 10',
    category: 'graded',
    setName: 'Surging Sparks',
    setCode: 'SV08',
    language: 'JP',
    priceCHF: 415,
    availability: 'in-stock',
    featured: true,
    imageSlots: ['product-p-023-main', 'product-p-023-back', 'product-p-023-label'],
    shortDescription: 'CGC Pristine 10. Japanese print, verifiable cert.',
    description: `Japanese alternate art Pikachu ex, graded CGC 10 Pristine.

${SLAB_NOTE}

CGC's Pristine 10 requires 10s across all four subgrades, which is a stricter bar than a PSA 10 — worth knowing when you compare prices across graders.`,
    specs: {
      Grader: 'CGC',
      Grade: '10 — Pristine',
      Language: 'Japanese',
      'Set code': 'SV08',
      'Slab condition': 'Case-fresh',
    },
    grading: { company: 'CGC', grade: '10', certNumber: '4921668003' },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-09',
  },
  {
    id: 'p-024',
    slug: 'ace-10-gardevoir-ex-special-illustration-sv04-de',
    name: 'Gardevoir ex Special Illustration Rare (SV04) — ACE 10',
    category: 'graded',
    setName: 'Paradox Rift',
    setCode: 'SV04',
    language: 'DE',
    priceCHF: 268,
    availability: 'low-stock',
    featured: true,
    imageSlots: ['product-p-024-main', 'product-p-024-back', 'product-p-024-label'],
    shortDescription: 'ACE 10 Gem Mint. German print, graded in Europe.',
    description: `German Special Illustration Rare Gardevoir ex, graded ACE 10 Gem Mint.

${SLAB_NOTE}

ACE grades in Europe, which means no transatlantic shipping and no customs exposure on the submission — one reason European collectors increasingly use them for mid-value cards.`,
    specs: {
      Grader: 'ACE',
      Grade: '10 — Gem Mint',
      Language: 'German',
      'Set code': 'SV04',
      'Graded in': 'Europe',
    },
    grading: { company: 'ACE', grade: '10', certNumber: 'ACE-2291845' },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-07-16',
  },
  {
    id: 'p-025',
    slug: 'psa-9-mew-ex-full-art-sv035-en',
    name: 'Mew ex Full Art (SV03.5) — PSA 9',
    category: 'graded',
    setName: '151',
    setCode: 'SV03.5',
    language: 'EN',
    priceCHF: 118,
    availability: 'in-stock',
    imageSlots: ['product-p-025-main', 'product-p-025-label'],
    shortDescription: 'PSA 9 Mint. A sensible way into a graded 151 card.',
    description: `Full Art Mew ex from 151, graded PSA 9 Mint.

${SLAB_NOTE}

A 9 rather than a 10 costs roughly a third of the price for a card that is, to the naked eye, identical. If you are buying to display rather than to resell, 9s are consistently better value.`,
    specs: {
      Grader: 'PSA',
      Grade: '9 — Mint',
      Language: 'English',
      'Set code': 'SV03.5',
    },
    grading: { company: 'PSA', grade: '9', certNumber: '79554120' },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-06-24',
  },

  /* ---------------------------------------------------------------- *
   * ACCESSORIES
   * ---------------------------------------------------------------- */
  {
    id: 'p-026',
    slug: 'card-sleeves-standard-100',
    name: 'Standard Card Sleeves, 100 pack — Matte Black',
    category: 'accessories',
    priceCHF: 9.5,
    availability: 'in-stock',
    imageSlots: ['product-p-026-main'],
    shortDescription: 'Matte black, acid-free, 66×91mm. What we sleeve our own singles in.',
    description: `Matte black standard-size sleeves, 100 per pack.

Acid-free and PVC-free, 66×91mm. These are the sleeves we use for every raw single we ship, which is the only recommendation that means anything.`,
    specs: {
      Quantity: '100 sleeves',
      Size: '66 × 91 mm',
      Finish: 'Matte',
      Material: 'Acid-free, PVC-free',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-04-12',
  },
  {
    id: 'p-027',
    slug: 'acrylic-display-case-booster-box',
    name: 'Acrylic Display Case — Booster Box',
    category: 'accessories',
    priceCHF: 34,
    comparePriceCHF: 42,
    availability: 'in-stock',
    isNew: true,
    imageSlots: ['product-p-027-main', 'product-p-027-alt'],
    shortDescription: 'UV-resistant acrylic case sized for a standard 36-pack display.',
    description: `A UV-resistant acrylic case sized for a standard Western booster display.

Magnetic closure, 4mm walls. If you are holding sealed product as an investment, a case does two things: it stops UV fading on the box art, and it stops the corners getting knocked in storage. Both are graded on when sealed product is assessed.`,
    specs: {
      Fits: 'Standard 36-pack display box',
      Material: 'UV-resistant acrylic, 4 mm',
      Closure: 'Magnetic',
      'Internal size': '≈ 150 × 105 × 85 mm',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-08-11',
  },
  {
    id: 'p-028',
    slug: 'toploaders-semi-rigid-50',
    name: 'Semi-Rigid Card Holders, 50 pack',
    category: 'accessories',
    priceCHF: 14,
    availability: 'low-stock',
    imageSlots: ['product-p-028-main'],
    shortDescription: 'The holders every grading company asks you to submit in.',
    description: `Semi-rigid card holders, 50 per pack.

These are what PSA, BGS and CGC all ask you to submit cards in — rigid toploaders are explicitly not accepted for submission. If you are planning to grade anything, buy these rather than toploaders.`,
    specs: {
      Quantity: '50 holders',
      Use: 'Grading submissions, long-term storage',
      Note: 'Accepted by PSA, BGS, CGC and ACE',
    },
    ricardoUrl: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
    addedAt: '2026-06-05',
  },
];

/* ==================================================================== *
 * DERIVED DATA
 * ==================================================================== */

const bySlug = new Map(products.map((product) => [product.slug, product]));
const byId = new Map(products.map((product) => [product.id, product]));

export function getProductBySlug(slug: string): Product | undefined {
  return bySlug.get(slug);
}

export function getProductById(id: string): Product | undefined {
  return byId.get(id);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((product) => product.category === category);
}

/** Products flagged `featured`, used by the graded spotlight and rails. */
export const featuredProducts = products.filter((product) => product.featured);

/** Newest first. */
export const newArrivals = [...products]
  .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
  .slice(0, 12);

/** Ranked best sellers, lowest rank first. */
export const bestSellers = products
  .filter((product) => product.bestSellerRank !== undefined)
  .sort((a, b) => (a.bestSellerRank ?? 99) - (b.bestSellerRank ?? 99));

/** Graded products with a slab, for the homepage spotlight. */
export const gradedSpotlight = products
  .filter((product) => product.category === 'graded' && product.grading && product.featured)
  .slice(0, 4);

/** Every card language actually present in the catalogue, in display order. */
export const LANGUAGE_ORDER: CardLanguage[] = ['EN', 'DE', 'FR', 'JP', 'IT', 'ES'];

export const availableLanguages: CardLanguage[] = LANGUAGE_ORDER.filter((language) =>
  products.some((product) => product.language === language),
);

/** Price bounds across the catalogue, used to seed the range slider. */
export const priceBounds = {
  min: Math.floor(Math.min(...products.map((product) => product.priceCHF))),
  max: Math.ceil(Math.max(...products.map((product) => product.priceCHF))),
};

/**
 * Photo brief fragments for the generated asset list. Keyed by the image slot
 * suffix so a product with slots [..-main, ..-back] gets the right brief for
 * each without repeating the text 28 times.
 */
export const PRODUCT_IMAGE_INTENTS: Record<string, { ratio: '3/4' | '1/1'; intent: string }> = {
  main: {
    ratio: '3/4',
    intent:
      'Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design.',
  },
  alt: {
    ratio: '3/4',
    intent:
      'Second angle: three-quarter view showing the depth and side of the box, or the reverse of the packaging. Same lighting setup as the main shot.',
  },
  back: {
    ratio: '3/4',
    intent:
      'Reverse of the card, shot flat and square. This is what buyers examine for edge whitening, so shoot it sharp and evenly lit — no glare across the surface.',
  },
  detail: {
    ratio: '1/1',
    intent:
      'Close macro of the specific flaw or feature named in the product description (edge whitening, print line, centring). Buyers should be able to judge the condition claim for themselves.',
  },
  label: {
    ratio: '1/1',
    intent:
      'Macro of the grading slab label showing grader, grade and certification number clearly legible. This is the image that lets a buyer verify the cert before purchase.',
  },
};

/* ---- Dev-time integrity checks ------------------------------------- */
if (import.meta.env?.DEV) {
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const product of products) {
    if (seenIds.has(product.id)) console.error(`[products] Duplicate id: ${product.id}`);
    if (seenSlugs.has(product.slug)) console.error(`[products] Duplicate slug: ${product.slug}`);
    seenIds.add(product.id);
    seenSlugs.add(product.slug);

    if (!product.ricardoUrl) {
      console.error(
        `[products] "${product.slug}" has no outbound URL — it cannot be bought anywhere.`,
      );
    }
    if (product.category === 'graded' && !product.grading) {
      console.error(`[products] "${product.slug}" is in the graded category but has no grading.`);
    }
    if (product.comparePriceCHF !== undefined && product.comparePriceCHF <= product.priceCHF) {
      console.error(`[products] "${product.slug}" comparePriceCHF is not above priceCHF.`);
    }
    if (product.imageSlots.length === 0) {
      console.error(`[products] "${product.slug}" has no image slots.`);
    }
  }
}
