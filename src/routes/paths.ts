/**
 * Route table — the single source of truth for URLs.
 *
 * Components link through PATHS rather than string literals, and the build-time
 * sitemap generator reads STATIC_ROUTES from here (product and category URLs
 * are expanded from the data files). Changing a URL is a one-line change.
 */

export const PATHS = {
  home: '/',
  shop: '/shop',
  category: (slug: string) => `/shop/${slug}`,
  product: (slug: string) => `/product/${slug}`,
  about: '/about',
  whereToBuy: '/where-to-buy',
  contact: '/contact',
  faq: '/faq',
  legal: {
    impressum: '/legal/impressum',
    privacy: '/legal/privacy',
    terms: '/legal/terms',
    shipping: '/legal/shipping',
  },
} as const;

export interface StaticRoute {
  path: string;
  /** Sitemap priority, 0–1. */
  priority: number;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
}

/** Every non-parameterised route. Feeds sitemap.xml at build time. */
export const STATIC_ROUTES: StaticRoute[] = [
  { path: PATHS.home, priority: 1.0, changefreq: 'daily' },
  { path: PATHS.shop, priority: 0.9, changefreq: 'daily' },
  { path: PATHS.whereToBuy, priority: 0.8, changefreq: 'monthly' },
  { path: PATHS.about, priority: 0.7, changefreq: 'monthly' },
  { path: PATHS.contact, priority: 0.6, changefreq: 'monthly' },
  { path: PATHS.faq, priority: 0.6, changefreq: 'monthly' },
  { path: PATHS.legal.impressum, priority: 0.3, changefreq: 'yearly' },
  { path: PATHS.legal.privacy, priority: 0.3, changefreq: 'yearly' },
  { path: PATHS.legal.terms, priority: 0.3, changefreq: 'yearly' },
  { path: PATHS.legal.shipping, priority: 0.4, changefreq: 'yearly' },
];
