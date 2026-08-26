/**
 * Generates CLIENT-CONTENT-NEEDED.md.
 *
 * Scans the data files, the locale files and the image manifest for anything
 * still marked as a placeholder, and produces one checklist the client can
 * work through. Generated rather than hand-written so it cannot drift: fill a
 * placeholder in, re-run, and it disappears from the list.
 *
 * Usage: node scripts/generate-content-needed.mjs   (also runs on `pnpm build`)
 */

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const load = (relative) => import(pathToFileURL(join(root, relative)).href);

const { imageManifest } = await load('src/data/imageManifest.ts');
const { site } = await load('src/data/site.ts');
const { faqs } = await load('src/data/faqs.ts');
const { reviews } = await load('src/data/reviews.ts');
const { products } = await load('src/data/products.ts');

/* ---- Collect ------------------------------------------------------- */

/** Walk an object and report every string containing PLACEHOLDER. */
function findPlaceholders(value, path = []) {
  const hits = [];
  if (typeof value === 'string') {
    if (value.includes('PLACEHOLDER')) hits.push({ path: path.join('.'), value });
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      hits.push(...findPlaceholders(child, [...path, key]));
    }
  }
  return hits;
}

const sitePlaceholders = findPlaceholders(site);

// site.ts marks some fields with a trailing `// PLACEHOLDER` comment rather
// than in the value itself — pick those up from the source.
const siteSource = readFileSync(join(root, 'src', 'data', 'site.ts'), 'utf8');
const commentedPlaceholders = siteSource
  .split('\n')
  .map((line, index) => ({ line: line.trim(), number: index + 1 }))
  .filter((entry) => /\/\/\s*PLACEHOLDER/i.test(entry.line))
  .map((entry) => ({
    field: entry.line.split(':')[0].trim(),
    note: entry.line.split('// PLACEHOLDER')[1]?.replace(/^[\s—-]*/, '') ?? '',
    number: entry.number,
  }));

const faqPlaceholders = faqs.filter((faq) => faq.answer.includes('[PLACEHOLDER'));

const imagesNeeded = imageManifest.filter((slot) => !slot.src);
const priorityImages = imagesNeeded.filter((slot) => slot.priority);

// Locale coverage.
const localeDir = join(root, 'src', 'locales');
const localeFiles = readdirSync(localeDir).filter((f) => f.endsWith('.json'));
const DEFAULT_LOCALE = 'fr';
const defaultLocale = JSON.parse(
  readFileSync(join(localeDir, `${DEFAULT_LOCALE}.json`), 'utf8'),
);

function countLeaves(value) {
  if (typeof value !== 'object' || value === null) return 1;
  if (Array.isArray(value)) return value.reduce((n, v) => n + countLeaves(v), 0);
  return Object.values(value).reduce((n, v) => n + countLeaves(v), 0);
}
const stringCount = countLeaves(defaultLocale);

const untranslated = localeFiles
  .filter((f) => f !== `${DEFAULT_LOCALE}.json`)
  .map((f) => {
    const data = JSON.parse(readFileSync(join(localeDir, f), 'utf8'));
    return { locale: f.replace('.json', ''), stubbed: Boolean(data._todo) };
  });

// Legal document placeholders live in the locale file.
const legalPlaceholders = [];
for (const [key, doc] of Object.entries(defaultLocale.legal ?? {})) {
  if (doc && typeof doc === 'object' && Array.isArray(doc.sections)) {
    for (const section of doc.sections) {
      if (section.placeholder) {
        legalPlaceholders.push({
          doc: key.replace('Doc', ''),
          heading: section.heading,
          note: section.placeholder,
        });
      }
    }
  }
}

/* ---- Render -------------------------------------------------------- */

const out = [];
const w = (line = '') => out.push(line);

w('# PokéBoost — content still needed from the client');
w();
w('> Generated from the code by `pnpm content:needed`. Do not edit by hand —');
w('> fill a placeholder in and re-run, and it drops off this list.');
w();
w('Everything below is scaffolded and working. It is showing placeholder content');
w('until you supply the real thing. Items marked **launch blocker** should not go');
w('live as they stand.');
w();

/* Blockers first. */
w('## Launch blockers');
w();
w('### 1. Reviews are invented — **launch blocker**');
w();
w(`\`src/data/reviews.ts\` contains ${reviews.length} placeholder testimonials. They were`);
w('written to show the shape and tone of a real review, **not** to be published as');
w('genuine customer feedback.');
w();
w('Publishing invented testimonials as real is misleading, and in Switzerland it');
w('falls under the UWG rules on unfair commercial practices. Replace them with');
w('actual feedback from your Ricardo seller page, which publishes buyer ratings');
w('you can quote with attribution, or from Instagram comments and DMs with the');
w("buyer's permission.");
w();
w('### 2. Impressum fields are empty — **launch blocker**');
w();
w('Swiss businesses are legally required to publish these, and the page is');
w('reachable from every route. All fields live in `src/data/site.ts` under');
w('`impressum`.');
w();
if (commentedPlaceholders.length || sitePlaceholders.length) {
  w('| Field | Where | Note |');
  w('|---|---|---|');
  for (const entry of commentedPlaceholders) {
    w(`| \`${entry.field}\` | site.ts:${entry.number} | ${entry.note || '—'} |`);
  }
  for (const entry of sitePlaceholders) {
    w(`| \`${entry.path}\` | site.ts | ${entry.value.replace(/\|/g, '\\|')} |`);
  }
  w();
}

w('### 3. Product links all point at the shop front page — **launch blocker**');
w();
w('The Ricardo storefront URL and the Instagram handle you supplied in review are');
w('now wired in, so the site-level outbound links are correct.');
w();
w('What is still generic is per-product: every entry in `src/data/products.ts`');
w('carries the same `ricardoUrl` — the shop front page — rather than a link to');
w('that individual listing. A buyer who clicks "Buy on Ricardo" from a specific');
w('card lands on the shop and has to find it again, which is where most of them');
w('will give up. These are placeholder products, so this resolves itself as you');
w('replace them with real stock: paste each listing URL into its `ricardoUrl`.');
w();
w('`src/data/site.ts` still holds the contact email, phone number and address as');
w('placeholders, and they are published in the Organization structured data on');
w('every route — so search engines are currently being told the business is at');
w('Musterstrasse 1 on +41 00 000 00 00.');
w();

/* Images. */
w('---');
w();
w('## Photography');
w();
w(`**${imagesNeeded.length} images needed.** The full brief — what each shot should`);
w('show, at what size — is in `public/images/README.md`, which is also generated');
w('and is the file to send to whoever is taking the photographs.');
w();
if (priorityImages.length) {
  w('Start with these; they load first and carry the most weight:');
  w();
  for (const slot of priorityImages) {
    w(`- \`${slot.id}\` — ${slot.label} (${slot.width}×${slot.height})`);
  }
  w();
}
const byPage = imagesNeeded.reduce((acc, slot) => {
  acc[slot.page] = (acc[slot.page] ?? 0) + 1;
  return acc;
}, {});
w('Breakdown by page:');
w();
for (const [page, count] of Object.entries(byPage).sort((a, b) => b[1] - a[1])) {
  w(`- ${page}: ${count}`);
}
w();
w('Until they arrive, every position renders a labelled box showing what belongs');
w('there. Nothing is broken and no layout will shift when the real files land.');
w();
w('### Assets that must come from the client or official sources');
w();
w("- **All product photography** — every `product-*` slot must use the client's own");
w('  photography or a supplier asset pack licensed for resale use.');
w('- **Logo source file** — the lockup is supplied and in use, and the favicon and');
w('  app-icon set are generated from it by `pnpm assets:import`. A vector original');
w('  would still be an improvement on the 1182px raster: an SVG stays crisp at any');
w('  size and would sharpen the favicon in particular.');
w('- **Real founder/team photography** — the About-page portrait must depict the actual');
w('  people involved. No fabricated employee likenesses.');
w('- **Third-party brand marks** — source Ricardo, Instagram, TWINT, Visa, Mastercard,');
w('  Apple Pay, Klarna, Instagram, and TikTok marks from official brand kits and follow');
w('  their usage guidelines.');
w();

/* Provenance of what is already in place. */
const supplied = imageManifest.filter((slot) => slot.src);
if (supplied.length) {
  w('### What is already in place, and what it is');
  w();
  w(`${supplied.length} image slots are filled. **Every one of them is AI-generated** —`);
  w('see `src/assets/images/asset-manifest.md` for the prompt direction used. They were');
  w('produced deliberately brand-safe: generic unbranded card objects, no logos, no');
  w('trade dress, no Pokémon characters or card art.');
  w();
  w('They are good enough to launch on, and they are honest as *decorative* imagery.');
  w('Two carry a caveat you should act on:');
  w();
  w('- **`about-founder-portrait`** is a fictional stand-in, not a real person. An About');
  w('  page whose whole job is "here is the actual human you are buying from" is');
  w('  undermined by a synthetic face. **Replace before launch.**');
  w('- **The nine Instagram tiles** are generated scenes, not real posts. If the section');
  w('  implies a live feed, either swap in real screenshots or wire the feed up — see');
  w('  `src/lib/instagram.ts`.');
  w();
  w('Everything else (category tiles, heroes, workspace, packed order) is generic');
  w('product photography standing in for the real thing. Replacing it with photographs');
  w('of actual stock will improve the site, but nothing is misleading as it stands.');
  w();
}

/* Copy. */
w('---');
w();
w('## Copy to review or supply');
w();
w('### Legal documents');
w();
w('Structure and headings are in place; the operative wording needs you (or your');
w('lawyer). They live under `legal` in each of the three locale files.');
w();
if (legalPlaceholders.length) {
  w('| Document | Section | What is needed |');
  w('|---|---|---|');
  for (const entry of legalPlaceholders) {
    w(`| ${entry.doc} | ${entry.heading} | ${entry.note.replace(/\|/g, '\\|')} |`);
  }
  w();
}
w('All four legal pages are set to `noindex` while they are drafts. Flip');
w('`draft={false}` on each page component once the copy is final.');
w();

w('### FAQ answers');
w();
if (faqPlaceholders.length) {
  w(`${faqPlaceholders.length} answer(s) in \`src/data/faqs.ts\` need a decision from you:`);
  w();
  for (const faq of faqPlaceholders) {
    w(`- **${faq.question}** — ${faq.answer.match(/\[PLACEHOLDER[^\]]*\]/)?.[0] ?? ''}`);
  }
  w();
}

w('### About page');
w();
w('`about.founder.signature` in each locale file is a placeholder for your');
w('name and a line about you. The rest of the About copy is written but is our');
w('interpretation of the business — read it and correct anything that is not true.');
w();
w('The stats row (years collecting, orders shipped, cards graded) is switched off');
w('in `src/data/site.ts` → `stats.enabled: false`. Turn it on **only** if you can');
w('supply real numbers. Invented figures on the page whose job is trust would work');
w('against the rest of it.');
w();

w(`### Product catalogue`);
w();
w(`\`src/data/products.ts\` holds ${products.length} products across all six categories. They are`);
w('realistic in shape — real set codes, plausible prices, correctly formatted cert');
w('numbers — but **none of them are real listings**. Every one needs to be replaced');
w('with or confirmed against your actual stock before launch.');
w();
w('Cert numbers especially: the page tells buyers to verify them on the grading');
w('company database, so a number that does not resolve is worse than no number.');
w();

/* Translation. */
w('---');
w();
w('## Translation');
w();
const stubbed = untranslated.filter((entry) => entry.stubbed);

w(`Each locale file holds **${stringCount} strings**, including the product and`);
w('FAQ copy, which is translated as well as the interface.');
w();
w('**French is the default.** It is bundled with the site and is what a visitor');
w('gets when their browser language is not German or English. German and English');
w('load on demand.');
w();
w('| Locale | Status |');
w('|---|---|');
w(`| \`fr\` | ✅ default, translated — ${stringCount} strings |`);
for (const entry of untranslated) {
  w(
    `| \`${entry.locale}\` | ${entry.stubbed ? `⬜ untranslated — all ${stringCount} strings` : `✅ translated — ${stringCount} strings`} |`,
  );
}
w();

if (stubbed.length) {
  w('The language switcher already offers these locales — it just shows English');
  w('text under their labels. Two options:');
  w();
  w('1. **Translate before launch.** Send `src/locales/fr.json` to a translator; they');
  w('   return files with the same keys. Delete the `_todo` line from each.');
  w('2. **Hide the switcher until then.** Trim `SUPPORTED_LOCALES` in');
  w("   `src/lib/i18n.ts` to `['en']` and the switcher disappears on its own.");
  w();
  w('Option 2 is the honest choice if translation is not happening soon: a German');
  w('language option that serves English reads as broken rather than multilingual.');
  w();
} else {
  w('All locales are translated. Two things worth knowing if you edit them:');
  w();
  w('- **German uses Swiss orthography** — `ss` throughout, never `ß`. A German');
  w('  reader will not mind; a Swiss one notices immediately.');
  w('- **Keys must stay in step.** Every `{{placeholder}}` and every `_other`');
  w('  plural key has to survive translation, or that string renders broken. A key');
  w('  present in one locale and missing in another does NOT fall back to English —');
  w('  it falls back to French, so a German reader would see a French sentence.');
  w('  Add every new key to all three files.');
  w('- **Product and FAQ text is translated too.** The English in');
  w('  `src/data/products.ts` and `src/data/faqs.ts` is the source of record; the');
  w('  translations live under `productCopy` and `faqCopy` in the locale files.');
  w('  When you replace a placeholder product with real stock, add its three');
  w('  entries (name, short description, description) to all three locales.');
  w('- **Spec labels and values are shared.** "Factory sealed" is translated once');
  w('  under `specValues` and applies to every product that uses it, now and in');
  w('  future — you rarely need to add new ones.');
  w();
  w('Terms left in English on purpose: platform names (Ricardo, Instagram,');
  w('TWINT), graders (PSA, BGS, CGC, ACE), and the TCG vocabulary both language');
  w('communities actually use — display, booster, Elite Trainer Box, toploader,');
  w('sleeve, slab, Near Mint.');
  w();
}
w("Note the UI language is separate from a product's card language — a");
w('French-speaking collector often wants Japanese cards, and the catalogue filters');
w('on that independently.');
w();
w('**Customer reviews are deliberately NOT translated.** A review is somebody');
w("else's words; showing a translated version as though they wrote it would be");
w('misleading. They render in whatever language they were left in, which is also');
w('what will happen when the placeholders are replaced with real Ricardo and');
w('Instagram feedback.');
w();

/* Config. */
w('---');
w();
w('## Configuration');
w();
w('| What | Where | Currently |');
w('|---|---|---|');
w(`| Canonical domain | \`src/data/site.ts\` → \`url\` | \`${site.url}\` |`);
w('| Contact form endpoint | `VITE_CONTACT_ENDPOINT` | unset — form is stubbed |');
w('| Newsletter endpoint | `VITE_NEWSLETTER_ENDPOINT` | unset — form is stubbed |');
w('| Instagram feed | `VITE_INSTAGRAM_ENDPOINT` | unset — nine fixed image slots |');
w();
w('Both forms validate and show their success and error states today; they just do');
w('not send anywhere. See `src/lib/contact.ts` and `src/lib/newsletter.ts` — each');
w('lists suitable providers and the one line that needs changing.');
w();
w('The canonical domain feeds `sitemap.xml`, the canonical tags and the JSON-LD, so');
w('it must be right before the site is submitted to any search engine.');
w();

writeFileSync(join(root, 'CLIENT-CONTENT-NEEDED.md'), out.join('\n'), 'utf8');

console.log(
  `[generate-content-needed] ${imagesNeeded.length} images, ${legalPlaceholders.length} legal sections, ` +
    `${faqPlaceholders.length} FAQ answers, ${untranslated.filter((l) => l.stubbed).length} locales → CLIENT-CONTENT-NEEDED.md`,
);
