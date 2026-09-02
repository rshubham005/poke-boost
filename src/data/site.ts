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
    'Swiss collector-run source for sealed Pokémon TCG displays, Elite Trainer Boxes, boosters and graded singles. Buy through our Ricardo storefront, and see new stock first on Instagram.',

  /** Canonical origin. Must be updated before the sitemap is generated. */
  url: 'https://pokeboost.ch', // PLACEHOLDER — client to confirm final domain

  locale: {
    /** French: the business is Romandie-facing. See src/lib/i18n.ts. */
    default: 'fr',
    /** French first — the order here is the order in the language switcher. */
    supported: ['fr', 'de', 'en'] as const,
    currency: 'CHF',
    /**
     * Number formatting for PRICES only, and deliberately fixed rather than
     * following the UI locale.
     *
     * de-CH renders 1'234.50; fr-CH renders 1'234,50. Swiss price tags and the
     * Ricardo listings this site links to use the period, so a French visitor
     * comparing our page against the listing sees the same figure either way.
     * Dates and month names DO follow the UI locale — see lib/format.ts.
     */
    numberFormat: 'de-CH',
  },

  contact: {
    email: 'contact@pokeboost.ch',
    phone: '+41 00 000 00 00', // PLACEHOLDER
    /**
     * Shown on the contact page as an expectation, not a promise.
     *
     * NOT rendered directly — the UI reads `contact.responseTimeValue` from the
     * locale files. This was leaking English onto the French page.
     */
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
   * Outbound channels.
   *
   * Ricardo is the ONLY storefront: it holds the payment and runs buyer
   * protection, and every product-level call to action resolves to it. There is
   * still no cart and no checkout on this site.
   *
   * Instagram sits beside it as a sales channel in its own right: stock is
   * posted there first and a lot of it sells by DM, with whatever is left going
   * up on Ricardo. It still cannot take a payment by itself, so `kind` stays
   * 'social' — that is what keeps the primary CTA and the buyer-protection
   * copy pointed at Ricardo.
   *
   * Cardmarket was removed at the client's request (review notes, Aug 2026).
   * If it ever comes back it belongs here as a second `kind: 'storefront'`
   * entry, and `channels` below will pick it up automatically.
   */
  storefronts: {
    ricardo: {
      kind: 'storefront',
      name: 'Ricardo',
      url: 'https://www.ricardo.ch/fr/shop/PokeBoost/offers/',
      /** One line on what a buyer should expect on this platform. */
      expect:
        'Switzerland’s own marketplace. Buy now or bid, pay by the Swiss methods you already use, and have it delivered or hand it over in person.',
      strengths: [
        'Various Swiss payment methods',
        'Home delivery, or collection in person',
        'Auction and buy-now listings',
      ],
      imageSlot: 'home-wtb-ricardo',
      screenshotSlot: 'wtb-ricardo-storefront',
    },
  },

  social: {
    instagram: {
      kind: 'social',
      name: 'Instagram',
      handle: '@poke_.boost',
      url: 'https://www.instagram.com/poke_.boost/',
      expect:
        'Where new stock goes up first, and where a lot of it sells. Ask about condition or claim something by DM; whatever is still here afterwards goes up on Ricardo.',
      strengths: [
        'New arrivals posted here first',
        'Ask about condition before you commit',
        'Pull rates and openings from our own displays',
        'Buy direct by DM, or wait for the Ricardo listing',
      ],
      imageSlot: 'home-wtb-instagram',
      screenshotSlot: 'wtb-instagram-profile',
    },
  },

  shipping: {
    /**
     * Free shipping above this amount, in CHF — SINGLES AND GRADED CARDS ONLY.
     * Sealed product always pays the parcel rate, because a display costs real
     * money to post safely. The copy has to say so wherever the threshold is
     * mentioned, or it is a promise the business cannot keep.
     */
    freeThreshold: 150,
    /**
     * Two rates, not one. A card travels as a letter in a sleeve and a
     * toploader, which is why it is cheap; anything that has to go as a parcel
     * — sealed product above all — goes tracked and costs what tracking costs.
     * Both figures are in CHF and both are quoted to the buyer, because
     * quoting only the parcel rate made cards look four times dearer to post
     * than they are.
     */
    parcelRate: 9,
    cardRate: 2,
    /**
     * NOT rendered directly — the UI reads `whereToBuy.dispatch.timeValue` from
     * the locale files. This was leaking English onto the French page.
     */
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
   *
   * The rendered copy comes from `home.trust.<id>` in the locale files; these
   * strings are the English source of record. Keep the two in step.
   *
   * `authenticity` used to read "sourced from official distribution only".
   * The client corrected that in review: the shop also carries pre-owned and
   * secondary-market stock, so the claim was not true as written. It now
   * covers both, because a trust strip that overstates is worse than one that
   * claims less.
   */
  trust: [
    {
      id: 'swiss-dispatch',
      label: 'Swiss dispatch',
      detail: 'Packed and posted from Switzerland in 2–3 working days.',
    },
    {
      id: 'authenticity',
      label: 'Every item verified',
      detail: 'Sealed from official distribution, pre-owned checked card by card.',
    },
    {
      id: 'collector-run',
      label: 'Collector-run',
      detail: 'Bought, checked and packed by one collector, not a warehouse.',
    },
    {
      id: 'secure-checkout',
      label: 'Secure checkout',
      detail: 'Payment and buyer protection handled by Ricardo.',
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

/**
 * The outbound channels in display order: buy on Ricardo, follow on Instagram.
 *
 * Components render this rather than reaching into `site.storefronts` /
 * `site.social` directly, so adding or removing a channel is a one-line change
 * here. Branch on `kind`, never on `name` — only a 'storefront' can take a
 * payment, and Instagram must never be presented as though it can.
 */
export const channels = [site.storefronts.ricardo, site.social.instagram];

/** Only the channels that can actually take a payment. Product CTAs use these. */
export const storefronts = [site.storefronts.ricardo];
