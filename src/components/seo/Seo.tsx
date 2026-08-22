import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

import { site } from '@/data/site';
import { getImageSlot } from '@/data/imageManifest';
import { SUPPORTED_LOCALES, currentLocale } from '@/lib/i18n';
import { truncate } from '@/lib/format';

/**
 * Per-route metadata.
 *
 * One <Seo> per page. Emits title, description, canonical, hreflang alternates
 * for all three locales, Open Graph and Twitter cards, and any JSON-LD the page
 * supplies.
 *
 * JSON-LD is passed as an object and stringified here so no page ever hand-writes
 * a <script> tag, and so we can guarantee the @context is present.
 */

export interface SeoProps {
  title: string;
  description: string;
  /** Absolute path, e.g. "/shop/graded". Defaults to the current location. */
  path?: string;
  /**
   * Image slot id (preferred) or absolute path for the social preview.
   * A slot with no real asset yet falls back to one that has one — pointing
   * og:image at a 404 is worse than pointing it at a generic image.
   */
  ogImage?: string;
  /** "website" for pages, "article" for content, "product" for detail pages. */
  type?: 'website' | 'article' | 'product';
  /** Keep this route out of search results (used on the 404). */
  noIndex?: boolean;
  /** One or more JSON-LD objects. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function Seo({
  title,
  description,
  path,
  ogImage,
  type = 'website',
  noIndex = false,
  jsonLd,
}: SeoProps) {
  const location = useLocation();
  const locale = currentLocale();

  // Canonical never carries query params — a filtered shop view is the same
  // page as the unfiltered one as far as search engines are concerned.
  const routePath = path ?? location.pathname;
  const canonical = `${site.url}${routePath === '/' ? '' : routePath}`;

  // Don't append the brand to a title that already names it — the home page
  // passes a title that leads with "PokéBoost", and suffixing gave us
  // "PokéBoost — … — PokéBoost".
  const fullTitle = title.includes(site.name) ? title : `${title} — ${site.name}`;
  const metaDescription = truncate(description, 158);
  /*
   * Resolve the social image through the manifest so we never advertise a file
   * that does not exist. Order: the requested slot if it has a real asset →
   * the dedicated OG image if it has one → the hero, which does. The hero is
   * 16/9 against Open Graph's preferred 1.91/1, close enough to crop well.
   */
  const resolveImage = (): string => {
    if (ogImage?.startsWith('http')) return ogImage;
    if (ogImage?.startsWith('/')) return `${site.url}${ogImage}`;

    const candidates = [ogImage, 'global-og-default', 'home-hero-primary'].filter(
      Boolean,
    ) as string[];

    for (const id of candidates) {
      const slot = getImageSlot(id);
      if (slot?.src) return `${site.url}${slot.src}`;
    }
    return `${site.url}/images/home-hero-primary.webp`;
  };

  const image = resolveImage();

  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet prioritizeSeoTags>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonical} />

      {noIndex && <meta name="robots" content="noindex, follow" />}

      {/* hreflang. The site serves one URL per route in all locales — language
          is a client-side preference, not a URL segment — so every alternate
          points at the same path, which is what x-default is for. */}
      {SUPPORTED_LOCALES.map((code) => (
        <link key={code} rel="alternate" hrefLang={code} href={canonical} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content={locale} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={image} />

      {blocks.map((block, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify({ '@context': 'https://schema.org', ...block })}
        </script>
      ))}
    </Helmet>
  );
}
