import type { Product, CardLanguage, Availability } from '@/data/products';
import type { CategorySlug } from '@/data/categories';

/**
 * Collation locale for name sorting, when the caller does not supply one.
 *
 * A bare string rather than a call into lib/i18n: this module is deliberately
 * pure — no React, no router, no DOM, no i18next — which is what lets the unit
 * tests drive it directly and what keeps it out of the i18n dependency graph.
 * useProducts passes the live locale; everything else gets the site default.
 */
const DEFAULT_COLLATION = 'fr-CH';

/**
 * Catalogue logic — filter, sort and search.
 *
 * Deliberately pure and UI-free: these are plain functions over arrays with no
 * React, no router and no DOM, which is what makes them unit-testable. The
 * useProducts hook in src/hooks/useProducts.ts is a thin wrapper that binds
 * this to URL state.
 */

export type SortKey = 'newest' | 'price-asc' | 'price-desc' | 'name';

export const SORT_KEYS: SortKey[] = ['newest', 'price-asc', 'price-desc', 'name'];

export interface CatalogueFilters {
  categories: CategorySlug[];
  languages: CardLanguage[];
  availability: Availability[];
  /** Inclusive CHF bounds. */
  minPrice?: number;
  maxPrice?: number;
  /** Restrict to products carrying a grading slab. */
  gradedOnly: boolean;
  /** Free-text query across name, set name and set code. */
  query: string;
}

export const EMPTY_FILTERS: CatalogueFilters = {
  categories: [],
  languages: [],
  availability: [],
  gradedOnly: false,
  query: '',
};

/* ==================================================================== *
 * SEARCH
 * ==================================================================== */

/** Strip diacritics and case so "Pokemon" matches "Pokémon". */
export function normalise(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Score a product against a query. Higher is better; 0 means no match.
 *
 * Weighting is deliberate rather than uniform: a collector typing "SV10" wants
 * the set, and a collector typing "charizard" wants the card. An exact set-code
 * hit therefore outranks a partial name hit.
 */
export function scoreProduct(product: Product, query: string): number {
  const q = normalise(query);
  if (!q) return 0;

  const terms = q.split(/\s+/).filter(Boolean);
  const name = normalise(product.name);
  const setName = normalise(product.setName ?? '');
  const setCode = normalise(product.setCode ?? '');
  const category = normalise(product.category);
  const language = normalise(product.language ?? '');
  const grade = normalise(
    product.grading ? `${product.grading.company} ${product.grading.grade}` : '',
  );

  let total = 0;

  for (const term of terms) {
    let best = 0;

    if (setCode && setCode === term) best = Math.max(best, 100);
    else if (setCode && setCode.startsWith(term)) best = Math.max(best, 70);

    if (name.startsWith(term)) best = Math.max(best, 60);
    else if (name.includes(term)) best = Math.max(best, 40);

    if (setName.includes(term)) best = Math.max(best, 35);
    if (grade && grade.includes(term)) best = Math.max(best, 30);
    if (category.includes(term)) best = Math.max(best, 20);
    if (language === term) best = Math.max(best, 25);

    // Every term must contribute, so a two-word query can't match on one word.
    if (best === 0) return 0;
    total += best;
  }

  // Nudge in-stock items up so the top result is usually buyable.
  if (product.availability === 'in-stock') total += 5;

  return total;
}

export function searchProducts(products: Product[], query: string): Product[] {
  if (!query.trim()) return [];
  return products
    .map((product) => ({ product, score: scoreProduct(product, query) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name))
    .map((entry) => entry.product);
}

/* ==================================================================== *
 * FILTER
 * ==================================================================== */

export function filterProducts(products: Product[], filters: CatalogueFilters): Product[] {
  return products.filter((product) => {
    if (filters.categories.length && !filters.categories.includes(product.category)) return false;

    if (filters.languages.length) {
      if (!product.language || !filters.languages.includes(product.language)) return false;
    }

    if (filters.availability.length && !filters.availability.includes(product.availability)) {
      return false;
    }

    if (filters.gradedOnly && !product.grading) return false;

    if (filters.minPrice !== undefined && product.priceCHF < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && product.priceCHF > filters.maxPrice) return false;

    if (filters.query.trim() && scoreProduct(product, filters.query) === 0) return false;

    return true;
  });
}

/* ==================================================================== *
 * SORT
 * ==================================================================== */

export function sortProducts(
  products: Product[],
  sort: SortKey,
  collation: string = DEFAULT_COLLATION,
): Product[] {
  const sorted = [...products];

  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.priceCHF - b.priceCHF || a.name.localeCompare(b.name));
    case 'price-desc':
      return sorted.sort((a, b) => b.priceCHF - a.priceCHF || a.name.localeCompare(b.name));
    case 'name':
      // Swiss collation in the reader's own language, so accented characters
      // sort where they expect them — this was pinned to de-CH when English was
      // the default and German the only accent-bearing locale.
      return sorted.sort((a, b) => a.name.localeCompare(b.name, collation));
    case 'newest':
    default:
      return sorted.sort(
        (a, b) => b.addedAt.localeCompare(a.addedAt) || a.name.localeCompare(b.name),
      );
  }
}

/* ==================================================================== *
 * COMBINED
 * ==================================================================== */

export function queryCatalogue(
  products: Product[],
  filters: CatalogueFilters,
  sort: SortKey,
  collation: string = DEFAULT_COLLATION,
): Product[] {
  const filtered = filterProducts(products, filters);

  // A text query implies relevance ordering unless the user picked a sort.
  if (filters.query.trim() && sort === 'newest') {
    return filtered.sort((a, b) => scoreProduct(b, filters.query) - scoreProduct(a, filters.query));
  }

  return sortProducts(filtered, sort, collation);
}

/* ==================================================================== *
 * RELATED PRODUCTS
 * ==================================================================== */

/**
 * Related items for a product detail page: same category first, preferring the
 * same set and then the same language, never including the product itself.
 */
export function relatedProducts(products: Product[], product: Product, limit = 6): Product[] {
  return products
    .filter((candidate) => candidate.id !== product.id && candidate.category === product.category)
    .map((candidate) => {
      let score = 0;
      if (candidate.setCode && candidate.setCode === product.setCode) score += 3;
      if (candidate.language && candidate.language === product.language) score += 2;
      if (candidate.availability === 'in-stock') score += 1;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score || a.candidate.name.localeCompare(b.candidate.name))
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

/* ==================================================================== *
 * DERIVED HELPERS
 * ==================================================================== */

/** Percentage saved against the compare-at price, rounded down. */
export function savingsPercent(product: Product): number | null {
  if (!product.comparePriceCHF || product.comparePriceCHF <= product.priceCHF) return null;
  return Math.floor(((product.comparePriceCHF - product.priceCHF) / product.comparePriceCHF) * 100);
}

/**
 * Whether the product can be bought anywhere.
 *
 * `ricardoUrl` is a required field, so the type system already covers the
 * obvious case. This still earns its keep: it catches an empty string, which
 * is what a half-finished copy-paste in products.ts actually looks like, and
 * the test in catalogue.test.ts asserts across the whole catalogue.
 */
export function hasOutboundLink(product: Product): boolean {
  return Boolean(product.ricardoUrl?.trim());
}

/** Count of active filters, used for the mobile filter badge. */
export function activeFilterCount(filters: CatalogueFilters): number {
  return (
    filters.categories.length +
    filters.languages.length +
    filters.availability.length +
    (filters.gradedOnly ? 1 : 0) +
    (filters.minPrice !== undefined ? 1 : 0) +
    (filters.maxPrice !== undefined ? 1 : 0) +
    (filters.query.trim() ? 1 : 0)
  );
}
