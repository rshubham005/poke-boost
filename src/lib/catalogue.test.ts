import { describe, it, expect } from 'vitest';

import {
  normalise,
  scoreProduct,
  searchProducts,
  filterProducts,
  sortProducts,
  queryCatalogue,
  relatedProducts,
  savingsPercent,
  hasOutboundLink,
  activeFilterCount,
  EMPTY_FILTERS,
  type CatalogueFilters,
} from './catalogue';
import { products } from '@/data/products';
import type { Product } from '@/data/products';

/**
 * Catalogue logic tests.
 *
 * These run against the real seeded catalogue rather than fixtures, so they
 * double as integrity checks on src/data/products.ts — if someone adds a
 * product with a duplicate slug or no outbound link, these fail.
 */

const withFilters = (overrides: Partial<CatalogueFilters> = {}): CatalogueFilters => ({
  ...EMPTY_FILTERS,
  ...overrides,
});

describe('catalogue data integrity', () => {
  it('seeds at least 24 products', () => {
    expect(products.length).toBeGreaterThanOrEqual(24);
  });

  it('covers all six categories', () => {
    const covered = new Set(products.map((p) => p.category));
    expect(covered).toEqual(
      new Set(['displays', 'etbs', 'boosters', 'singles', 'graded', 'accessories']),
    );
  });

  it('includes at least four graded cards with a cert number', () => {
    const graded = products.filter((p) => p.grading?.certNumber);
    expect(graded.length).toBeGreaterThanOrEqual(4);
  });

  it('gives every product a way to be bought', () => {
    const orphans = products.filter((p) => !hasOutboundLink(p));
    expect(orphans.map((p) => p.slug)).toEqual([]);
  });

  it('has unique ids and slugs', () => {
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
  });

  it('only sets comparePriceCHF above the actual price', () => {
    const bad = products.filter(
      (p) => p.comparePriceCHF !== undefined && p.comparePriceCHF <= p.priceCHF,
    );
    expect(bad.map((p) => p.slug)).toEqual([]);
  });

  it('spreads products across several availability states', () => {
    const states = new Set(products.map((p) => p.availability));
    expect(states.size).toBeGreaterThanOrEqual(4);
  });

  it('gives every graded product a grading block', () => {
    const bad = products.filter((p) => p.category === 'graded' && !p.grading);
    expect(bad.map((p) => p.slug)).toEqual([]);
  });
});

describe('normalise', () => {
  it('strips case and diacritics', () => {
    expect(normalise('Pokémon')).toBe('pokemon');
    expect(normalise('  Zürich ')).toBe('zurich');
  });
});

describe('scoreProduct', () => {
  const display = products.find((p) => p.slug === 'destined-rivals-display-box-sv10-de')!;

  it('returns 0 for an empty query', () => {
    expect(scoreProduct(display, '')).toBe(0);
    expect(scoreProduct(display, '   ')).toBe(0);
  });

  it('ranks an exact set-code match above a name match', () => {
    const bySetCode = scoreProduct(display, 'SV10');
    const byName = scoreProduct(display, 'destined');
    expect(bySetCode).toBeGreaterThan(byName);
  });

  it('is case- and accent-insensitive', () => {
    expect(scoreProduct(display, 'sv10')).toBe(scoreProduct(display, 'SV10'));
    expect(scoreProduct(display, 'pokemon')).toBeGreaterThan(0);
    expect(scoreProduct(display, 'Pokémon')).toBeGreaterThan(0);
  });

  it('requires every term to match, not just one', () => {
    expect(scoreProduct(display, 'destined rivals')).toBeGreaterThan(0);
    expect(scoreProduct(display, 'destined lorcana')).toBe(0);
  });

  it('matches on grading company and grade', () => {
    const psa = products.find((p) => p.grading?.company === 'PSA')!;
    expect(scoreProduct(psa, 'PSA')).toBeGreaterThan(0);
  });
});

describe('searchProducts', () => {
  it('returns nothing for an empty query', () => {
    expect(searchProducts(products, '')).toEqual([]);
  });

  it('finds products by set code', () => {
    const found = searchProducts(products, 'SV10');
    expect(found.length).toBeGreaterThan(0);
    expect(found.every((p) => p.setCode === 'SV10' || p.name.toLowerCase().includes('sv10'))).toBe(
      true,
    );
  });

  it('finds products by card name', () => {
    const found = searchProducts(products, 'charizard');
    expect(found.length).toBeGreaterThanOrEqual(2);
  });

  it('returns an empty array for nonsense', () => {
    expect(searchProducts(products, 'zzzzqqqq')).toEqual([]);
  });

  it('orders by descending relevance', () => {
    const found = searchProducts(products, 'SV10');
    const scores = found.map((p) => scoreProduct(p, 'SV10'));
    expect([...scores].sort((a, b) => b - a)).toEqual(scores);
  });
});

describe('filterProducts', () => {
  it('returns everything when no filters are set', () => {
    expect(filterProducts(products, EMPTY_FILTERS)).toHaveLength(products.length);
  });

  it('filters by a single category', () => {
    const result = filterProducts(products, withFilters({ categories: ['graded'] }));
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.category === 'graded')).toBe(true);
  });

  it('treats multiple categories as OR', () => {
    const result = filterProducts(products, withFilters({ categories: ['graded', 'displays'] }));
    expect(result.every((p) => p.category === 'graded' || p.category === 'displays')).toBe(true);
    expect(result.length).toBeGreaterThan(
      filterProducts(products, withFilters({ categories: ['graded'] })).length,
    );
  });

  it('filters by card language', () => {
    const result = filterProducts(products, withFilters({ languages: ['JP'] }));
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.language === 'JP')).toBe(true);
  });

  it('excludes products with no language when filtering by language', () => {
    const result = filterProducts(products, withFilters({ languages: ['EN'] }));
    expect(result.every((p) => p.language !== undefined)).toBe(true);
  });

  it('filters by availability', () => {
    const result = filterProducts(products, withFilters({ availability: ['sold-out'] }));
    expect(result.every((p) => p.availability === 'sold-out')).toBe(true);
  });

  it('filters to graded only', () => {
    const result = filterProducts(products, withFilters({ gradedOnly: true }));
    expect(result.length).toBeGreaterThanOrEqual(4);
    expect(result.every((p) => p.grading !== undefined)).toBe(true);
  });

  it('applies inclusive price bounds', () => {
    const result = filterProducts(products, withFilters({ minPrice: 50, maxPrice: 100 }));
    expect(result.every((p) => p.priceCHF >= 50 && p.priceCHF <= 100)).toBe(true);
  });

  it('combines filters as AND', () => {
    const result = filterProducts(
      products,
      withFilters({ categories: ['graded'], languages: ['JP'] }),
    );
    expect(result.every((p) => p.category === 'graded' && p.language === 'JP')).toBe(true);
  });

  it('can produce an empty result', () => {
    const result = filterProducts(
      products,
      withFilters({ categories: ['accessories'], gradedOnly: true }),
    );
    expect(result).toEqual([]);
  });
});

describe('sortProducts', () => {
  it('sorts price ascending', () => {
    const sorted = sortProducts(products, 'price-asc');
    const prices = sorted.map((p) => p.priceCHF);
    expect([...prices].sort((a, b) => a - b)).toEqual(prices);
  });

  it('sorts price descending', () => {
    const sorted = sortProducts(products, 'price-desc');
    const prices = sorted.map((p) => p.priceCHF);
    expect([...prices].sort((a, b) => b - a)).toEqual(prices);
  });

  it('sorts newest first', () => {
    const sorted = sortProducts(products, 'newest');
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i - 1].addedAt >= sorted[i].addedAt).toBe(true);
    }
  });

  it('sorts by name', () => {
    const sorted = sortProducts(products, 'name');
    const names = sorted.map((p) => p.name);
    expect([...names].sort((a, b) => a.localeCompare(b, 'de-CH'))).toEqual(names);
  });

  it('does not mutate the input array', () => {
    const before = [...products];
    sortProducts(products, 'price-desc');
    expect(products).toEqual(before);
  });
});

describe('queryCatalogue', () => {
  it('filters then sorts', () => {
    const result = queryCatalogue(products, withFilters({ categories: ['displays'] }), 'price-asc');
    expect(result.every((p) => p.category === 'displays')).toBe(true);
    const prices = result.map((p) => p.priceCHF);
    expect([...prices].sort((a, b) => a - b)).toEqual(prices);
  });

  it('uses relevance ordering when a query is present and sort is default', () => {
    const result = queryCatalogue(products, withFilters({ query: 'SV10' }), 'newest');
    const scores = result.map((p) => scoreProduct(p, 'SV10'));
    expect([...scores].sort((a, b) => b - a)).toEqual(scores);
  });

  it('respects an explicit sort over relevance', () => {
    const result = queryCatalogue(products, withFilters({ query: 'pokemon' }), 'price-asc');
    const prices = result.map((p) => p.priceCHF);
    expect([...prices].sort((a, b) => a - b)).toEqual(prices);
  });
});

describe('relatedProducts', () => {
  const product = products.find((p) => p.slug === 'destined-rivals-display-box-sv10-de')!;

  it('never includes the product itself', () => {
    const related = relatedProducts(products, product);
    expect(related.some((p) => p.id === product.id)).toBe(false);
  });

  it('stays within the same category', () => {
    const related = relatedProducts(products, product);
    expect(related.every((p) => p.category === product.category)).toBe(true);
  });

  it('respects the limit', () => {
    expect(relatedProducts(products, product, 2)).toHaveLength(2);
  });

  it('prefers the same set code', () => {
    const related = relatedProducts(products, product);
    const sameSet = products.filter(
      (p) =>
        p.id !== product.id && p.category === product.category && p.setCode === product.setCode,
    );
    if (sameSet.length > 0) {
      expect(related[0].setCode).toBe(product.setCode);
    }
  });
});

describe('savingsPercent', () => {
  it('returns null with no compare price', () => {
    const product = products.find((p) => p.comparePriceCHF === undefined)!;
    expect(savingsPercent(product)).toBeNull();
  });

  it('computes a rounded-down percentage', () => {
    const fake = { priceCHF: 289, comparePriceCHF: 329 } as Product;
    expect(savingsPercent(fake)).toBe(12);
  });

  it('returns null when the compare price is not higher', () => {
    const fake = { priceCHF: 100, comparePriceCHF: 100 } as Product;
    expect(savingsPercent(fake)).toBeNull();
  });
});

describe('activeFilterCount', () => {
  it('counts nothing for empty filters', () => {
    expect(activeFilterCount(EMPTY_FILTERS)).toBe(0);
  });

  it('counts each selection', () => {
    expect(
      activeFilterCount(
        withFilters({
          categories: ['graded', 'displays'],
          languages: ['JP'],
          gradedOnly: true,
          query: 'charizard',
        }),
      ),
    ).toBe(5);
  });

  it('ignores a whitespace-only query', () => {
    expect(activeFilterCount(withFilters({ query: '   ' }))).toBe(0);
  });
});
