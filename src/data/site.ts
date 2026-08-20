/**
 * Site-wide configuration and business details.
 *
 * This is the file the client's technical colleague edits most often: contact
 * details, storefront URLs, shipping thresholds and legal entity fields all
 * live here rather than being scattered through components.
 *
 * Anything marked PLACEHOLDER must be replaced before launch — those values are
 * listed in CLIENT-CONTENT-NEEDED.md and several are legally required in
 * Switzerland (see the impressum block).
 */

export const site = {
  name: 'PokéBoost',
  /** Used in <title> suffixes and JSON-LD. */
  legalName: 'PokéBoost', // PLACEHOLDER — client to supply registered legal name
  tagline: 'Sealed product and graded singles, shipped from Switzerland.',
  description:
    'Swiss collector-run source for sealed Pokémon TCG displays, Elite Trainer Boxes, boosters and graded singles. Buy through our Cardmarket and Ricardo storefronts.',

  /** Canonical origin. Must be updated before the sitemap is generated. */
  url: 'https://pokeboost.ch', // PLACEHOLDER — client to confirm final domain

  locale: {
    default: 'en',
    supported: ['en', 'de', 'fr'] as const,
    /** Swiss market: prices in CHF, Swiss-German number formatting. */
    currency: 'CHF',
    numberFormat: 'de-CH',
  },

  contact: {
    email: 'hello@pokeboost.ch', // PLACEHOLDER
    phone: '+41 00 000 00 00', // PLACEHOLDER
    /** Shown on the contact page as an expectation, not a promise. */
    responseTime: 'within 24 hours on working days',
    address: {
      street: 'Musterstrasse 1', // PLACEHOLDER
      postalCode: '8000', // PLACEHOLDER
      city: 'Zürich', // PLACEHOLDER
      canton: 'ZH', // PLACEHOLDER
      country: 'Switzerland',
      countryCode: 'CH',
    },
  },

  /**
   * Outbound storefronts. Every product-level call to action on this site
   * resolves to one of these — there is no cart and no checkout here.
   */
  storefronts: {
    cardmarket: {
      name: 'Cardmarket',
      url: 'https://www.cardmarket.com/en/Pokemon', // PLACEHOLDER — client's seller page
      /** One line on what a buyer should expect on this platform. */
      expect:
        'Europe’s largest TCG marketplace. Buyer protection on every order, tracked shipping, and our full seller history in one place.',
      strengths: [
        'Buyer protection on every transaction',
        'Full public seller rating and order history',
        'Best for singles and graded cards',
        'Ships across Europe, not just Switzerland',
      ],
      imageSlot: 'home-wtb-cardmarket',
      screenshotSlot: 'wtb-cardmarket-storefront',
    },
    ricardo: {
      name: 'Ricardo',
      url: 'https://www.ricardo.ch', // PLACEHOLDER — client's seller page
      expect:
        'Switzerland’s own marketplace. Pay with TWINT, buy now or bid, and keep the whole transaction domestic.',
      strengths: [
        'TWINT and Swiss payment methods',
        'Domestic shipping, no customs',
        'Auction and buy-now listings',
        'Best for sealed displays and bundles',
      ],
      imageSlot: 'home-wtb-ricardo',
      screenshotSlot: 'wtb-ricardo-storefront',
    },
  },

  social: {
    instagram: {
      handle: '@pokeboost', // PLACEHOLDER
      url: 'https://instagram.com/pokeboost', // PLACEHOLDER
    },
  },

  shipping: {
    /** Free shipping above this amount, in CHF. */
    freeThreshold: 150,
    /** Flat rate below the threshold, in CHF. */
    standardRate: 7,
    dispatchTime: '2–3 working days',
    origin: 'Switzerland',
    /** Short line used in the announcement bar and trust strip. */
    summary: 'Dispatched from Switzerland, 2–3 working days.',
    carriers: ['Swiss Post'],
    international: 'We ship within Switzerland and Liechtenstein.',
  },

  /**
   * Trust strip — four claims, each of which must be true. Do not add a claim
   * here that the business cannot stand behind.
   */
  trust: [
    {
      id: 'swiss-dispatch',
      label: 'Swiss dispatch',
      detail: 'Packed and posted from Switzerland in 2–3 working days.',
    },
    {
      id: 'authenticity',
      label: 'Authenticity guaranteed',
      detail: 'Sealed product sourced from official distribution only.',
    },
    {
      id: 'collector-run',
      label: 'Collector-run',
      detail: 'Bought, checked and packed by one collector, not a warehouse.',
    },
    {
      id: 'secure-checkout',
      label: 'Secure checkout',
      detail: 'Payment and buyer protection handled by Cardmarket and Ricardo.',
    },
  ],

  /**
   * Impressum fields. Swiss businesses are legally required to publish these.
   * All are placeholders until the client supplies them.
   */
  impressum: {
    legalName: '[PLACEHOLDER — registered legal name]',
    legalForm: '[PLACEHOLDER — e.g. Einzelunternehmen / GmbH]',
    representative: '[PLACEHOLDER — name of owner or managing director]',
    uid: '[PLACEHOLDER — CHE-000.000.000]',
    vatNumber: '[PLACEHOLDER — CHE-000.000.000 MWST, or "not VAT registered"]',
    commercialRegister: '[PLACEHOLDER — register office and entry number, if registered]',
  },

  /** Stats row on /about. Rendered only when `enabled` is true — see README. */
  stats: {
    enabled: false,
    items: [
      { value: '', label: 'Years collecting' },
      { value: '', label: 'Orders shipped' },
      { value: '', label: 'Cards submitted for grading' },
    ],
  },
} as const;

export type Site = typeof site;

/** Convenience: the two outbound platforms as an array, in display order. */
export const storefronts = [site.storefronts.cardmarket, site.storefronts.ricardo];
