/**
 * Generates public/images/README.md from src/data/imageManifest.ts.
 *
 * Runs on every `pnpm build` and on demand via `pnpm assets:manifest`. The
 * output is the asset request list handed to the client: every image position
 * on the site, what it should depict, and the dimensions to supply.
 *
 * The manifest is imported directly — Node 22.6+ strips TypeScript types
 * natively, so there is no parallel parser to keep in sync and no chance of
 * the generated brief drifting from what the site actually renders.
 * (`imageManifest.ts` optional-chains `import.meta.env` for exactly this.)
 */

import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifestUrl = pathToFileURL(join(root, 'src', 'data', 'imageManifest.ts')).href;
const outDir = join(root, 'public', 'images');
const outPath = join(outDir, 'README.md');

const { imageManifest } = await import(manifestUrl);

if (!Array.isArray(imageManifest) || imageManifest.length === 0) {
  console.error('[generate-image-readme] Manifest is empty — refusing to write.');
  process.exit(1);
}

const PAGE_TITLES = {
  global: 'Global — used sitewide',
  home: 'Home page',
  shop: 'Shop',
  category: 'Category landing pages',
  product: 'Product photography',
  about: 'About page',
  'where-to-buy': 'Where to buy',
  contact: 'Contact',
};

const PAGE_ORDER = [
  'global',
  'home',
  'category',
  'product',
  'about',
  'where-to-buy',
  'shop',
  'contact',
];

const byPage = imageManifest.reduce((acc, slot) => {
  (acc[slot.page] ??= []).push(slot);
  return acc;
}, {});

const total = imageManifest.length;
const supplied = imageManifest.filter((slot) => slot.src).length;
const outstanding = total - supplied;

const out = [];
const w = (line = '') => out.push(line);

w('# PokéBoost — image assets required');
w();
w('> Generated from `src/data/imageManifest.ts`. Do not edit by hand —');
w('> run `pnpm assets:manifest` (or `pnpm build`) to regenerate.');
w();
w(`**${outstanding} of ${total} images still needed.**`);
w();
w('## How to supply an image');
w();
w('1. Export at the **1x dimensions** listed below, plus a **2x** version at double size.');
w('2. Name files `<slot-id>-<width>x<height>.webp`; put doubled dimensions in the 2x');
w('   filename, and place them in `public/images/generated/`.');
w('3. Open `src/data/imageManifest.ts`, find the matching entry, and add two lines:');
w();
w('   ```ts');
w("   src: '/images/generated/<slot-id>-<width>x<height>.webp',");
w("   src2x: '/images/generated/<slot-id>-<2x-width>x<2x-height>.webp',");
w('   ```');
w();
w('That is the whole change. No component edits, and the layout will not shift, because');
w('the dimensions are already reserved in the page.');
w();
w('**Format** — WebP preferred (AVIF is fine too), quality around 80. Logos as SVG.');
w();
w('**Lighting** — shoot dark. The site background is `#0B0D12`; product lit against a');
w('white background will look pasted on. Warm key light suits the gold accent.');
w();
w('**Rights** — please supply photography you own or are licensed to use. Photographs of');
w('sealed product you physically hold are exactly right. Please do **not** send official');
w('Pokémon key art, logos, or promotional renders — that artwork belongs to Nintendo,');
w('Creatures and GAME FREAK and cannot be used in the site design.');
w();
w('---');
w();

for (const page of PAGE_ORDER) {
  const group = byPage[page];
  if (!group?.length) continue;

  w(`## ${PAGE_TITLES[page] ?? page}`);
  w();
  w(`${group.length} image${group.length === 1 ? '' : 's'}.`);
  w();

  for (const slot of group) {
    w(`### ${slot.label}`);
    w();
    w(`- **Slot id:** \`${slot.id}\``);
    w(
      `- **Size (1x):** ${slot.width} × ${slot.height} px — supply 2x at ${slot.width * 2} × ${slot.height * 2}`,
    );
    w(`- **Aspect ratio:** ${slot.ratio}`);
    if (slot.priority) {
      w('- **Above the fold** — loads first and drives the page score. Prioritise its quality.');
    }
    w(`- **Status:** ${slot.src ? '✅ supplied' : '⬜ needed'}`);
    w();
    w(`**What it should show:** ${slot.intent}`);
    w();
  }

  w('---');
  w();
}

w('## Checklist');
w();
for (const slot of imageManifest) {
  w(`- [${slot.src ? 'x' : ' '}] \`${slot.id}\` — ${slot.label} (${slot.width}×${slot.height})`);
}
w();

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, out.join('\n'), 'utf8');

console.log(
  `[generate-image-readme] ${total} slots (${outstanding} outstanding) → public/images/README.md`,
);
