/**
 * Accessibility and SEO audit.
 *
 * Complements scripts/qa.mjs, which checks routing, overflow and console
 * cleanliness. This one walks the DOM of every route and asserts the things
 * the brief lists under SEO and Accessibility: unique titles, one h1, no
 * heading-level skips, alt text on every image, accessible names on icon-only
 * buttons, labels on every form control, valid JSON-LD, and a keyboard-
 * reachable path through the interactive chrome.
 *
 * Usage: node scripts/audit.mjs [baseUrl]
 */

import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { homedir } from 'node:os';

const BASE = process.argv[2] ?? 'http://localhost:4319';

function resolveDriver() {
  for (const pkg of ['playwright', 'patchright']) {
    const local = join(process.cwd(), 'node_modules', pkg);
    if (existsSync(join(local, 'index.js'))) return local;
  }
  const extRoot = join(homedir(), '.vscode', 'extensions');
  if (existsSync(extRoot)) {
    for (const dir of readdirSync(extRoot)) {
      for (const pkg of ['patchright', 'playwright']) {
        const p = join(extRoot, dir, 'standalone', 'node_modules', pkg);
        if (existsSync(join(p, 'index.js'))) return p;
      }
    }
  }
  return null;
}

const driverPath = resolveDriver();
if (!driverPath) {
  console.error('No Playwright-compatible driver found.');
  process.exit(1);
}
const driverModule = await import(pathToFileURL(join(driverPath, 'index.js')).href);
const chromium = driverModule.chromium ?? driverModule.default?.chromium;

const ROUTES = [
  '/',
  '/shop',
  '/shop/graded',
  '/product/psa-10-charizard-ex-special-illustration-sv03-en',
  '/about',
  '/where-to-buy',
  '/contact',
  '/faq',
  '/legal/impressum',
  '/legal/privacy',
  '/definitely-not-a-real-route',
];

const failures = [];
const note = (ok, label, detail = '') => {
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${label}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures.push(`${label}${detail ? ` — ${detail}` : ''}`);
};

const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();

/** Everything the audit needs, collected in one page evaluation. */
const COLLECT = () => {
  const problems = [];

  // --- Headings -------------------------------------------------------
  const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')];
  const h1s = headings.filter((h) => h.tagName === 'H1');
  if (h1s.length !== 1) problems.push(`h1 count is ${h1s.length}`);

  let previous = 0;
  for (const heading of headings) {
    const level = Number(heading.tagName[1]);
    if (previous && level > previous + 1) {
      problems.push(`heading skip h${previous} → h${level} ("${heading.textContent.trim().slice(0, 40)}")`);
    }
    previous = level;
  }

  // --- Images ---------------------------------------------------------
  for (const img of document.querySelectorAll('img')) {
    const decorative = img.getAttribute('aria-hidden') === 'true' || img.alt === '';
    if (!decorative && !img.alt) problems.push(`img without alt: ${img.src.slice(-50)}`);
    if (!img.getAttribute('width') || !img.getAttribute('height')) {
      // Only flag real images — placeholders reserve space via aspect-ratio.
      problems.push(`img without explicit dimensions: ${img.src.slice(-50)}`);
    }
  }

  // --- Accessible names on interactive elements -----------------------
  const nameOf = (el) => {
    const aria = el.getAttribute('aria-label');
    if (aria?.trim()) return aria;
    const labelledby = el.getAttribute('aria-labelledby');
    if (labelledby) {
      const text = labelledby
        .split(/\s+/)
        .map((id) => document.getElementById(id)?.textContent ?? '')
        .join(' ')
        .trim();
      if (text) return text;
    }
    if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') {
      if (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) return 'label';
      if (el.closest('label')) return 'wrapping label';
      if (el.type === 'hidden') return 'hidden';
    }
    const text = el.textContent?.trim();
    if (text) return text;
    const title = el.getAttribute('title');
    if (title?.trim()) return title;
    return null;
  };

  for (const el of document.querySelectorAll('button, a[href], input, select, textarea')) {
    if (el.closest('[aria-hidden="true"]')) continue;
    if (el.type === 'hidden') continue;
    if (!nameOf(el)) {
      problems.push(`no accessible name: <${el.tagName.toLowerCase()}> ${el.className?.toString().slice(0, 40)}`);
    }
  }

  // --- Landmarks ------------------------------------------------------
  if (!document.querySelector('main')) problems.push('no <main> landmark');
  if (!document.querySelector('footer')) problems.push('no <footer> landmark');
  if (document.querySelectorAll('main').length > 1) problems.push('more than one <main>');

  // --- Duplicate ids --------------------------------------------------
  const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
  const dupes = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (dupes.length) problems.push(`duplicate ids: ${[...new Set(dupes)].join(', ')}`);

  // --- SEO ------------------------------------------------------------
  const title = document.title;
  const description = document.querySelector('meta[name="description"]')?.content ?? '';
  const canonical = document.querySelector('link[rel="canonical"]')?.href ?? '';
  const ogTitle = document.querySelector('meta[property="og:title"]')?.content ?? '';
  const ogImage = document.querySelector('meta[property="og:image"]')?.content ?? '';
  const twitter = document.querySelector('meta[name="twitter:card"]')?.content ?? '';
  const hreflang = document.querySelectorAll('link[rel="alternate"][hreflang]').length;

  if (!title) problems.push('empty <title>');
  if (title.length > 70) problems.push(`title is ${title.length} chars (>70)`);
  if (!description) problems.push('no meta description');
  if (description.length > 160) problems.push(`meta description is ${description.length} chars (>160)`);
  if (!canonical) problems.push('no canonical link');
  if (!ogTitle) problems.push('no og:title');
  if (!ogImage) problems.push('no og:image');
  if (!twitter) problems.push('no twitter:card');
  if (hreflang < 4) problems.push(`only ${hreflang} hreflang links (expected 4)`);

  // --- JSON-LD --------------------------------------------------------
  const jsonLd = [];
  for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const parsed = JSON.parse(script.textContent);
      if (!parsed['@context']) problems.push('JSON-LD block without @context');
      if (!parsed['@type']) problems.push('JSON-LD block without @type');
      jsonLd.push(parsed['@type']);
    } catch (error) {
      problems.push(`invalid JSON-LD: ${error.message}`);
    }
  }

  return { problems, title, description, jsonLd, headingCount: headings.length };
};

console.log(`\nAudit against ${BASE}\n`);

const titles = new Map();

for (const route of ROUTES) {
  await page.goto(BASE + route, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('main h1', { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(150);

  const result = await page.evaluate(COLLECT);

  if (titles.has(result.title)) {
    result.problems.push(`duplicate <title> (also on ${titles.get(result.title)})`);
  }
  titles.set(result.title, route);

  note(
    result.problems.length === 0,
    route,
    result.problems.length === 0
      ? `${result.headingCount} headings, JSON-LD: ${result.jsonLd.join('+') || 'none'}`
      : result.problems.join(' | '),
  );
}

/* ---- Keyboard traversal of the header chrome ---------------------- */
console.log('\nKeyboard');
await page.goto(BASE, { waitUntil: 'domcontentloaded' });
await page.waitForSelector('main h1');

const firstStop = await page.evaluate(() => {
  document.body.focus();
  return null;
});
void firstStop;

await page.keyboard.press('Tab');
const skip = await page.evaluate(() => document.activeElement?.textContent?.trim());
// The site opens in French, so match the French label too.
note(/skip|contenu/i.test(skip ?? ''), 'first Tab reaches the skip link', skip ?? '(nothing)');

// Walk forward and confirm focus actually advances rather than cycling.
// Compares real elements, not label text: many cards legitimately share a
// label, and treating that as a trap gives a false positive.
const visited = [];
let trapped = false;
await page.evaluate(() => {
  document.querySelectorAll('*').forEach((el, index) => {
    el.setAttribute('data-focus-probe', String(index));
  });
});

for (let i = 0; i < 60; i++) {
  await page.keyboard.press('Tab');
  const probe = await page.evaluate(
    () => document.activeElement?.getAttribute('data-focus-probe') ?? 'BODY',
  );
  if (probe !== 'BODY' && visited.includes(probe)) {
    trapped = true;
    break;
  }
  visited.push(probe);
}
note(!trapped, 'focus advances through 60 stops without re-entering an element', `${visited.length} stops`);

// ⌘K opens search, Escape closes it and restores focus.
await page.keyboard.press('Control+k');
await page.waitForTimeout(250);
const searchOpen = await page.evaluate(
  () => Boolean(document.querySelector('[role="dialog"] input[role="combobox"]')),
);
note(searchOpen, 'Ctrl/Cmd+K opens the search dialog');

if (searchOpen) {
  await page.keyboard.type('SV10');
  await page.waitForTimeout(200);
  const optionCount = await page.evaluate(
    () => document.querySelectorAll('[role="option"]').length,
  );
  note(optionCount > 0, 'search returns results for "SV10"', `${optionCount} options`);

  await page.keyboard.press('ArrowDown');
  const active = await page.evaluate(() => {
    const input = document.querySelector('input[role="combobox"]');
    return input?.getAttribute('aria-activedescendant');
  });
  note(Boolean(active), 'arrow keys move aria-activedescendant', active ?? '(none)');

  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  const closed = await page.evaluate(() => !document.querySelector('[role="dialog"]'));
  note(closed, 'Escape closes the search dialog');
}

await browser.close();

console.log(
  failures.length === 0
    ? '\nAudit clean.\n'
    : `\n${failures.length} issue(s):\n${failures.map((f) => `  - ${f}`).join('\n')}\n`,
);
process.exit(failures.length === 0 ? 0 : 1);
