/**
 * Customer reviews.
 *
 * PLACEHOLDER DATA. These are written to show the shape and tone of a real
 * review, not to be published as if genuine. Before launch they must be
 * replaced with actual feedback exported from the client's Ricardo seller
 * page, which publishes buyer ratings that can be quoted with attribution,
 * or from comments and DMs on Instagram with the buyer's permission.
 *
 * Publishing invented testimonials as real customer feedback is misleading and,
 * in Switzerland, falls under the UWG rules on unfair commercial practices.
 * This is flagged in CLIENT-CONTENT-NEEDED.md as a launch blocker.
 */

export interface Review {
  id: string;
  author: string;
  /** 1–5. Rendered in mono alongside stars. */
  rating: 1 | 2 | 3 | 4 | 5;
  body: string;
  /** Which product or category the review relates to. */
  product?: string;
  /** ISO date. */
  date: string;
  /**
   * Where the review was originally left. Cardmarket was dropped in client
   * review; Instagram replaces it as the second channel buyers reach us on.
   */
  source: 'Ricardo' | 'Instagram' | 'Direct';
  /** Canton or city, adds credibility without exposing an address. */
  location?: string;
}

export const reviews: Review[] = [
  {
    id: 'r-01',
    author: 'M. Brunner',
    rating: 5,
    body: 'Display arrived two days after ordering, double-boxed and with the corners protected. The condition note on the listing was accurate down to the detail. This is how sealed product should be shipped.',
    product: 'Destined Rivals Display Box (SV10)',
    date: '2026-08-08',
    source: 'Instagram',
    location: 'Bern',
  },
  {
    id: 'r-02',
    author: 'L. Favre',
    rating: 5,
    body: 'Asked about a French print that was not listed. Got a reply the same evening, and the card was sourced and shipped within two weeks at a fair price. Genuinely helpful rather than just a shop.',
    product: 'Single card enquiry',
    date: '2026-07-30',
    source: 'Direct',
    location: 'Lausanne',
  },
  {
    id: 'r-03',
    author: 'S. Kaufmann',
    rating: 5,
    body: 'The cert number was in the listing, so I checked the PSA population report before I bought. More sellers should do that instead of making you ask.',
    product: 'Charizard ex SIR (SV03) — PSA 10',
    date: '2026-08-13',
    source: 'Instagram',
    location: 'Zürich',
  },
  {
    id: 'r-04',
    author: 'T. Meier',
    rating: 4,
    body: 'Card was exactly as described — the edge whitening was photographed, which I appreciated. Only reason for four stars is that I would have liked a tracked option under the free shipping threshold.',
    product: 'Umbreon VMAX Alt Art (SWSH07)',
    date: '2026-07-12',
    source: 'Ricardo',
    location: 'Luzern',
  },
  {
    id: 'r-05',
    author: 'A. Rossi',
    rating: 5,
    body: 'Bought a Japanese display and paid with TWINT through Ricardo. Straightforward, no customs, no waiting three weeks for something to clear. Will use again for JP product.',
    product: 'Mega Brave Display Box (M02)',
    date: '2026-08-17',
    source: 'Ricardo',
    location: 'Lugano',
  },
  {
    id: 'r-06',
    author: 'D. Schneider',
    rating: 5,
    body: 'I have bought from a lot of Swiss sellers. This is the only one that has told me not to buy something — talked me out of a sealed box that was overpriced at the time. That bought a lot of trust.',
    date: '2026-06-28',
    source: 'Direct',
    location: 'Basel',
  },
  {
    id: 'r-07',
    author: 'N. Peters',
    rating: 5,
    body: 'Slab arrived case-fresh, sleeved and double-boxed. Packed better than the grading company ships them.',
    product: 'Pikachu ex Alt Art (SV08) — CGC 10',
    date: '2026-08-11',
    source: 'Instagram',
    location: 'St. Gallen',
  },
  {
    id: 'r-08',
    author: 'C. Dubois',
    rating: 4,
    body: 'Good communication and quick dispatch. Would like to see more French-language sealed product in stock — it is hard to find in Switzerland.',
    product: 'Surging Sparks Display Box (SV08)',
    date: '2026-07-19',
    source: 'Instagram',
    location: 'Genève',
  },
];

/** Average rating, rounded to one decimal. */
export const averageRating =
  Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10;

export const reviewCount = reviews.length;
