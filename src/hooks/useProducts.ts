import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { currentLocale } from '@/lib/i18n';
import { products as allProducts } from '@/data/products';
import type { Product, CardLanguage, Availability } from '@/data/products';
import { isCategorySlug } from '@/data/categories';
import type { CategorySlug } from '@/data/categories';
import {
  queryCatalogue,
  activeFilterCount,
  EMPTY_FILTERS,
  SORT_KEYS,
  type CatalogueFilters,
  type SortKey,
} from '@/lib/catalogue';

/**
 * useProducts — binds the pure catalogue logic to URL search params.
 *
 * Filter state lives in the URL, not in component state, so a filtered view is
 * shareable, bookmarkable and survives the back button. The logic itself is in
 * src/lib/catalogue.ts and is unit-tested there; this hook only handles the
 * URL round-trip.
 *
 * Param shape (all optional):
 *   ?category=displays,graded
 *   &lang=EN,JP
 *   &stock=in-stock,pre-order
 *   &min=50&max=500
 *   &graded=1
 *   &q=charizard
 *   &sort=price-asc
 */

const PARAM = {
  category: 'category',
  language: 'lang',
  availability: 'stock',
  min: 'min',
  max: 'max',
  graded: 'graded',
  query: 'q',
  sort: 'sort',
} as const;

const LANGUAGES: CardLanguage[] = ['EN', 'DE', 'FR', 'JP', 'IT', 'ES'];
const AVAILABILITY: Availability[] = [
  'in-stock',
  'low-stock',
  'pre-order',
  'restocking',
  'sold-out',
];

function readList(params: URLSearchParams, key: string): string[] {
  const raw = params.get(key);
  if (!raw) return [];
  return raw
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
}

function readNumber(params: URLSearchParams, key: string): number | undefined {
  const raw = params.get(key);
  if (raw === null) return undefined;
  const value = Number(raw);
  return Number.isFinite(value) ? value : undefined;
}

export interface UseProductsOptions {
  /**
   * Restrict the whole result set to one category, regardless of URL params.
   * Used by /shop/:category so the category filter cannot be escaped.
   */
  lockedCategory?: CategorySlug;
  /** Override the source list, for tests or curated sub-catalogues. */
  source?: Product[];
}

export interface UseProductsResult {
  /** Filtered and sorted products. */
  results: Product[];
  /** Total before filtering, for "12 of 28" style counts. */
  total: number;
  filters: CatalogueFilters;
  sort: SortKey;
  activeCount: number;
  hasActiveFilters: boolean;

  toggleCategory: (slug: CategorySlug) => void;
  toggleLanguage: (language: CardLanguage) => void;
  toggleAvailability: (availability: Availability) => void;
  setPriceRange: (min?: number, max?: number) => void;
  setGradedOnly: (value: boolean) => void;
  setQuery: (value: string) => void;
  setSort: (value: SortKey) => void;
  clearFilter: (key: keyof CatalogueFilters) => void;
  clearAll: () => void;
}

export function useProducts(options: UseProductsOptions = {}): UseProductsResult {
  const { lockedCategory, source = allProducts } = options;
  const [searchParams, setSearchParams] = useSearchParams();
  // Subscribes this hook to language changes so the collation below re-derives.
  useTranslation();

  const filters = useMemo<CatalogueFilters>(() => {
    const categories = lockedCategory
      ? [lockedCategory]
      : readList(searchParams, PARAM.category).filter(isCategorySlug);

    return {
      categories,
      languages: readList(searchParams, PARAM.language).filter((value): value is CardLanguage =>
        LANGUAGES.includes(value as CardLanguage),
      ),
      availability: readList(searchParams, PARAM.availability).filter(
        (value): value is Availability => AVAILABILITY.includes(value as Availability),
      ),
      minPrice: readNumber(searchParams, PARAM.min),
      maxPrice: readNumber(searchParams, PARAM.max),
      gradedOnly: searchParams.get(PARAM.graded) === '1',
      query: searchParams.get(PARAM.query) ?? '',
    };
  }, [searchParams, lockedCategory]);

  const sort = useMemo<SortKey>(() => {
    const raw = searchParams.get(PARAM.sort) as SortKey | null;
    return raw && SORT_KEYS.includes(raw) ? raw : 'newest';
  }, [searchParams]);

  /*
   * Name sorting collates in the reader's own language, so a language switch
   * has to re-sort the grid rather than leave it in the previous locale's
   * order. Deriving the collation string during render — rather than calling
   * currentLocale() inside the memo — makes it a real dependency the linter can
   * see, and useTranslation() above is what re-renders us when the locale
   * changes. It is a string, so referential equality does the rest.
   */
  const collation = `${currentLocale()}-CH`;
  const results = useMemo(
    () => queryCatalogue(source, filters, sort, collation),
    [source, filters, sort, collation],
  );

  /** Write params, dropping empty ones so the URL stays clean. */
  const update = useCallback(
    (mutate: (params: URLSearchParams) => void) => {
      const next = new URLSearchParams(searchParams);
      mutate(next);

      for (const [key, value] of Array.from(next.entries())) {
        if (!value) next.delete(key);
      }

      // replace: filter changes should not each create a history entry.
      setSearchParams(next, { replace: true, preventScrollReset: true });
    },
    [searchParams, setSearchParams],
  );

  const toggleInList = useCallback(
    (key: string, value: string) => {
      update((params) => {
        const current = readList(params, key);
        const next = current.includes(value)
          ? current.filter((entry) => entry !== value)
          : [...current, value];
        if (next.length) params.set(key, next.join(','));
        else params.delete(key);
      });
    },
    [update],
  );

  return {
    results,
    total: lockedCategory
      ? source.filter((product) => product.category === lockedCategory).length
      : source.length,
    filters,
    sort,
    activeCount: activeFilterCount(
      // The locked category is not a user-removable filter, so it does not count.
      lockedCategory ? { ...filters, categories: [] } : filters,
    ),
    hasActiveFilters:
      activeFilterCount(lockedCategory ? { ...filters, categories: [] } : filters) > 0,

    toggleCategory: (slug) => toggleInList(PARAM.category, slug),
    toggleLanguage: (language) => toggleInList(PARAM.language, language),
    toggleAvailability: (availability) => toggleInList(PARAM.availability, availability),

    setPriceRange: (min, max) =>
      update((params) => {
        if (min === undefined) params.delete(PARAM.min);
        else params.set(PARAM.min, String(min));
        if (max === undefined) params.delete(PARAM.max);
        else params.set(PARAM.max, String(max));
      }),

    setGradedOnly: (value) =>
      update((params) => {
        if (value) params.set(PARAM.graded, '1');
        else params.delete(PARAM.graded);
      }),

    setQuery: (value) =>
      update((params) => {
        if (value.trim()) params.set(PARAM.query, value);
        else params.delete(PARAM.query);
      }),

    setSort: (value) =>
      update((params) => {
        if (value === 'newest') params.delete(PARAM.sort);
        else params.set(PARAM.sort, value);
      }),

    clearFilter: (key) =>
      update((params) => {
        switch (key) {
          case 'categories':
            params.delete(PARAM.category);
            break;
          case 'languages':
            params.delete(PARAM.language);
            break;
          case 'availability':
            params.delete(PARAM.availability);
            break;
          case 'gradedOnly':
            params.delete(PARAM.graded);
            break;
          case 'query':
            params.delete(PARAM.query);
            break;
          case 'minPrice':
          case 'maxPrice':
            params.delete(PARAM.min);
            params.delete(PARAM.max);
            break;
        }
      }),

    clearAll: () =>
      update((params) => {
        for (const key of Object.values(PARAM)) {
          if (key !== PARAM.sort) params.delete(key);
        }
      }),
  };
}

export { EMPTY_FILTERS };
