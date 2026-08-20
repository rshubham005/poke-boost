import { site } from '@/data/site';

export interface Crumb {
  label: string;
  /** Omit on the final crumb — the current page is not a link. */
  to?: string;
}

/**
 * BreadcrumbList structured data for a trail.
 *
 * Kept out of the Breadcrumbs component file so that module exports only
 * components, which is what React Fast Refresh needs.
 */
export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.to ? { item: `${site.url}${item.to}` } : {}),
    })),
  };
}
