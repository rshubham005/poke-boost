import { Helmet } from 'react-helmet-async';

import { site } from '@/data/site';
import { PATHS } from '@/routes/paths';

/**
 * Sitewide structured data — Organization and WebSite.
 *
 * Rendered once from the layout, so it is present on every route. Page-level
 * JSON-LD (Product, BreadcrumbList, FAQPage) is added by each page through
 * <Seo jsonLd={...} />.
 *
 * The WebSite block includes a SearchAction pointing at /shop?q=, which is what
 * lets Google surface a sitelinks search box.
 */
export function SiteSeo() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    description: site.description,
    logo: `${site.url}/images/global-logo-wordmark.svg`,
    email: site.contact.email,
    telephone: site.contact.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.contact.address.street,
      postalCode: site.contact.address.postalCode,
      addressLocality: site.contact.address.city,
      addressRegion: site.contact.address.canton,
      addressCountry: site.contact.address.countryCode,
    },
    areaServed: { '@type': 'Country', name: 'Switzerland' },
    sameAs: [
      site.social.instagram.url,
      site.storefronts.cardmarket.url,
      site.storefronts.ricardo.url,
    ],
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    inLanguage: [...site.locale.supported],
    publisher: { '@type': 'Organization', name: site.name },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${site.url}${PATHS.shop}?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(organization)}</script>
      <script type="application/ld+json">{JSON.stringify(website)}</script>
    </Helmet>
  );
}
