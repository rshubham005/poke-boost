/**
 * Headless QA runner.
 *
 * Checks the things the brief lists under "Done means" that only a real browser
 * can answer: console cleanliness, no horizontal scroll from 360px up, every
 * route resolving with exactly one h1, and motion actually stopping under
 * prefers-reduced-motion.
 *
 * Usage:
 *   pnpm build && pnpm preview --port 4319 &
 *   node scripts/qa.mjs [baseUrl]
 *
 * Browser resolution: this reuses whatever Chromium is already on the machine
 * (Playwright's cache, or the patchright copy bundled with a VS Code extension)
 * rather than adding a ~150MB dev dependency to the project. If none is found
 * it says so and exits non-zero instead of silently passing.
 */

import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { homedir } from 'node:os';

const BASE = process.argv[2] ?? 'http://localhost:4319';

/* ---- Locate a playwright-compatible driver -------------------------- */

function resolveDriver() {
  const candidates = [];

  // A patchright/playwright copy bundled with an installed VS Code extension.
  const extRoot = join(homedir(), '.vscode', 'extensions');
  if (existsSync(extRoot)) {
    for (const dir of readdirSync(extRoot)) {
      for (const pkg of ['patchright', 'playwright', 'playwright-core']) {
        const p = join(extRoot, dir, 'standalone', 'node_modules', pkg, 'index.js');
        if (existsSync(p)) candidates.push(join(extRoot, dir, 'standalone', 'node_modules', pkg));
      }
    }
  }

  // A local install, if the project ever grows one.
  for (const pkg of ['playwright', 'patchright']) {
    const p = join(process.cwd(), 'node_modules', pkg);
    if (existsSync(p)) candidates.unshift(p);
  }

  return candidates[0] ?? null;
}

const driverPath = resolveDriver();
if (!driverPath) {
  console.error(
    'No Playwright-compatible driver found. Run `npx playwright install chromium`\n' +
      'and `pnpm add -D playwright`, then re-run this script.',
  );
  process.exit(1);
}

const driverModule = await import(pathToFileURL(join(driverPath, 'index.js')).href);
// playwright exports chromium as a named export; patchright hangs it off default.
const chromium = driverModule.chromium ?? driverModule.default?.chromium;
if (!chromium) {
  console.error(`Driver at ${driverPath} exposes no chromium launcher.`);
  process.exit(1);
}

/* ---- Checks --------------------------------------------------------- */

const ROUTES = [
  '/',
  '/shop',
  '/shop?category=graded&lang=JP&sort=price-asc',
  '/shop/displays',
  '/shop/graded',
  '/shop/accessories',
  '/product/destined-rivals-display-box-sv10-de',
  '/product/psa-10-charizard-ex-special-illustration-sv03-en',
  '/product/card-sleeves-standard-100',
  '/about',
  '/where-to-buy',
  '/contact',
  '/contact?subject=product&product=Test%20Product',
  '/faq',
  '/legal/impressum',
  '/legal/privacy',
  '/legal/terms',
  '/legal/shipping',
  '/definitely-not-a-real-route',
];

const WIDTHS = [360, 390, 414, 768, 1024, 1280, 1440, 2560];

const failures = [];
const note = (ok, label, detail = '') => {
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${label}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures.push(`${label}${detail ? ` — ${detail}` : ''}`);
};

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();

const consoleIssues = [];
page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') {
    consoleIssues.push(`[${msg.type()}] ${page.url().replace(BASE, '')} :: ${msg.text()}`);
  }
});
page.on('pageerror', (err) => consoleIssues.push(`[pageerror] ${page.url()} :: ${err.message}`));
page.on('requestfailed', (req) => {
  const url = req.url();
  if (url.startsWith(BASE)) consoleIssues.push(`[requestfailed] ${url}`);
});

async function visit(path) {
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('main h1', { timeout: 8000 }).catch(() => {});
}

console.log(`\nQA against ${BASE}\n`);

/* 1. Every route resolves and renders exactly one h1. */
console.log('Routes');
for (const route of ROUTES) {
  await visit(route);
  const info = await page.evaluate(() => ({
    count: document.querySelectorAll('h1').length,
    text: document.querySelector('h1')?.textContent?.trim() ?? null,
    status: document.title,
  }));
  note(info.count === 1, `${route}`, info.count === 1 ? `h1 "${info.text}"` : `${info.count} h1s`);
}

/* 2. No horizontal scroll at any width. */
console.log('\nHorizontal overflow');
await visit('/');
for (const width of WIDTHS) {
  await page.setViewportSize({ width, height: 900 });
  await page.waitForTimeout(100);
  const m = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    innerW: window.innerWidth,
  }));
  note(m.scrollW <= m.innerW, `${width}px`, `scrollWidth ${m.scrollW}`);
}
await page.setViewportSize({ width: 1280, height: 900 });

/* 3. Motion stops under prefers-reduced-motion. */
console.log('\nReduced motion');
await page.emulateMedia({ reducedMotion: 'reduce' });
await visit('/');
const durations = await page.evaluate(() => {
  const s = getComputedStyle(document.documentElement);
  return ['instant', 'quick', 'base', 'slow', 'sheen'].map((k) => [
    k,
    s.getPropertyValue(`--duration-${k}`).trim(),
  ]);
});
for (const [name, value] of durations) {
  const stopped = value === '' || parseFloat(value) <= 1;
  note(stopped, `--duration-${name}`, value || '(unset)');
}
await page.emulateMedia({ reducedMotion: 'no-preference' });

/* 4. Design tokens actually reached the page. */
console.log('\nTokens');
await visit('/');
const tokens = await page.evaluate(() => {
  const s = getComputedStyle(document.documentElement);
  const h1 = document.querySelector('h1');
  return {
    bodyBg: getComputedStyle(document.body).backgroundColor,
    ink: s.getPropertyValue('--color-ink').trim(),
    accent: s.getPropertyValue('--color-accent').trim(),
    displayFont: h1 ? getComputedStyle(h1).fontFamily.split(',')[0].replace(/"/g, '') : null,
    lang: document.documentElement.lang,
    hasSkipLink: Boolean(document.querySelector('.skip-link')),
    hasMainLandmark: Boolean(document.querySelector('main#main')),
  };
});
note(tokens.bodyBg === 'rgb(11, 13, 18)', 'body background is --color-ink', tokens.bodyBg);
note(tokens.displayFont === 'Bricolage Grotesque Variable', 'display font loaded', tokens.displayFont);
// French, whatever language the QA browser asks for: the site no longer
// follows Accept-Language. See the detection note in src/lib/i18n.ts.
note(tokens.lang === 'fr', '<html lang> set by i18n', tokens.lang);
note(tokens.hasSkipLink, 'skip-to-content link present');
note(tokens.hasMainLandmark, 'main landmark present');

/* 5. Console cleanliness. */
console.log('\nConsole');
note(consoleIssues.length === 0, 'no errors or warnings', `${consoleIssues.length} found`);
for (const issue of consoleIssues) console.log(`        ${issue}`);

await browser.close();

console.log(
  failures.length === 0
    ? '\nAll checks passed.\n'
    : `\n${failures.length} check(s) failed:\n${failures.map((f) => `  - ${f}`).join('\n')}\n`,
);
process.exit(failures.length === 0 ? 0 : 1);
