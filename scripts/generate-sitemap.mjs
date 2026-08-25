/**
 * Generates dist/sitemap.xml and dist/robots.txt after the Vite build.
 *
 * Routes come from src/routes/paths.ts and are expanded with every category
 * and product from the data files, so adding a product to products.ts puts it
 * in the sitemap automatically — there is no second list to keep in sync.
 *
 * Runs against `dist` rather than `public` so the generated files are never
 * committed and can never go stale in the repo.
 */

import { writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

if (!existsSync(dist)) {
  console.error('[generate-sitemap] dist/ not found — run the Vite build first.');
  process.exit(1);
}

const load = (relative) => import(pathToFileURL(join(root, relative)).href);

const { STATIC_ROUTES, PATHS } = await load('src/routes/paths.ts');
const { site } = await load('src/data/site.ts');
const { products } = await load('src/data/products.ts');
const { categories } = await load('src/data/categories.ts');

const origin = site.url.replace(/\/$/, '');
const locales = [...site.locale.supported];

// Build date, not "now" — the sitemap should change only when content does.
const today = new Date().toISOString().slice(0, 10);

const urls = [
  ...STATIC_ROUTES.map((route) => ({
    loc: route.path,
    priority: route.priority,
    changefreq: route.changefreq,
    lastmod: today,
  })),

  ...categories.map((category) => ({
    loc: PATHS.category(category.slug),
    priority: 0.8,
    changefreq: 'weekly',
    lastmod: today,
  })),

  ...products.map((product) => ({
    loc: PATHS.product(product.slug),
    priority: 0.7,
    changefreq: 'weekly',
    // A product's own addedAt is a truthful lastmod.
    lastmod: product.addedAt,
  })),
];

const escape = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const body = urls
  .map((entry) => {
    const loc = `${origin}${entry.loc === '/' ? '/' : entry.loc}`;
    // Language is a client-side preference, not a URL segment, so every
    // alternate points at the same URL. x-default covers the rest.
    const alternates = locales
      .map(
        (code) =>
          `    <xhtml:link rel="alternate" hreflang="${code}" href="${escape(loc)}" />`,
      )
      .join('\n');

    return [
      '  <url>',
      `    <loc>${escape(loc)}</loc>`,
      `    <lastmod>${entry.lastmod}</lastmod>`,
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${entry.priority.toFixed(1)}</priority>`,
      alternates,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escape(loc)}" />`,
      '  </url>',
    ].join('\n');
  })
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`;

writeFileSync(join(dist, 'sitemap.xml'), sitemap, 'utf8');

const robots = `# ${site.name}
User-agent: *
Allow: /

# Filtered catalogue views are the same content as /shop and add nothing
# to an index; the canonical tag says so too, this just saves the crawl.
#
# The Allow line is load-bearing and must stay above the Disallow rules it
# overrides: the WebSite JSON-LD in src/components/seo/SiteSeo.tsx declares a
# SearchAction targeting /shop?q={search_term_string}, and Google only grants a
# sitelinks search box if it can actually crawl that target. Blanket-blocking
# ?q= made the SearchAction inert. Longest matching rule wins, so "/shop?q="
# beats both Disallow patterns below for exactly the search URL and nothing else.
Allow: /shop?q=
Disallow: /shop?
Disallow: /*?q=

Sitemap: ${origin}/sitemap.xml
`;

writeFileSync(join(dist, 'robots.txt'), robots, 'utf8');

console.log(
  `[generate-sitemap] ${urls.length} URLs → dist/sitemap.xml (+ robots.txt)`,
);
