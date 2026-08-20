# PokéBoost

Marketing and catalogue site for a Swiss Pokémon TCG business. Sealed product,
single cards and graded slabs, in CHF, for the Swiss market.

**There is no cart, no checkout and no payment here, by design.** Every
product-level call to action links out to the owner's Cardmarket or Ricardo
storefront, where the marketplace holds the money and runs buyer protection.
This site is the catalogue and the reference; the transaction happens where the
buyer is protected. If you are tempted to add a cart, read `/where-to-buy`
first — the reasoning is written out for customers there.

---

## Quick start

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

Node 20+ and pnpm are required (`packageManager` is pinned in `package.json`).

```bash
pnpm build        # generates docs + typechecks + builds + writes sitemap
pnpm preview      # serve dist/ locally on :4173
```

### All scripts

| Command | Does |
|---|---|
| `pnpm dev` | Dev server with HMR |
| `pnpm build` | Full production build (see the pipeline below) |
| `pnpm preview` | Serve `dist/` |
| `pnpm typecheck` | `tsc -b --noEmit` |
| `pnpm lint` / `lint:fix` | ESLint |
| `pnpm format` / `format:check` | Prettier |
| `pnpm test` / `test:watch` | Vitest — catalogue logic and the `cn()` config |
| `pnpm qa` | Headless: routes, 360px+ overflow, reduced motion, console |
| `pnpm audit` | Headless: headings, alt text, ARIA names, SEO tags, JSON-LD, keyboard |
| `pnpm assets:manifest` | Regenerate `public/images/README.md` |
| `pnpm content:needed` | Regenerate `CLIENT-CONTENT-NEEDED.md` |
| `pnpm sitemap` | Regenerate `dist/sitemap.xml` and `robots.txt` |

`pnpm qa` and `pnpm audit` need a running preview server:

```bash
pnpm build && pnpm preview --port 4319 &
pnpm qa && pnpm audit
```

They reuse whatever Chromium is already installed (Playwright's cache, or a
copy bundled with a VS Code extension) rather than adding a ~150 MB dev
dependency. If none is found they say so and exit non-zero. To install one:
`npx playwright install chromium`.

### What `pnpm build` actually runs

```
generate-image-readme.mjs   → public/images/README.md      (asset brief)
generate-content-needed.mjs → CLIENT-CONTENT-NEEDED.md     (client checklist)
tsc -b                      → typecheck, no emit
vite build                  → dist/
generate-sitemap.mjs        → dist/sitemap.xml, dist/robots.txt
```

The three generators import the TypeScript data files directly (Node 22+ strips
types natively), so the docs and the sitemap can never drift from the code.

---

## Stack

| | | Why |
|---|---|---|
| Vite 8 + React 19 + TypeScript | build & runtime | React 19 rather than 18: everything in the stack supports it and the scaffold already had it |
| Tailwind CSS v4 | styling | CSS-first `@theme` means the token file *is* the config — no `tailwind.config.ts` to drift |
| React Router 6 | routing | Route-level code splitting; filter state in URL params |
| motion | animation | Only for the two React Bits components, lazy-loaded |
| react-i18next | i18n | en / de / fr, de+fr lazily loaded |
| react-helmet-async | per-route meta | v3 supports React 19 |
| Vitest | tests | Catalogue logic is pure and UI-free, so it is directly testable |

No UI kit. No icon library. No CSS-in-JS. The design system is ~180 lines of
CSS custom properties.

---

## Project structure

```
scripts/                  build-time generators + headless QA
public/fonts/             self-hosted woff2 + OFL licences
public/images/            README.md is GENERATED — the asset brief
src/
  styles/
    tokens.css            ← the design system. Start here.
    base.css              resets, focus policy, reduced-motion switch
    utilities.css         custom utilities + the holo sheen
    fonts.css             @font-face, self-hosted
  data/                   ← the content layer. Edit these, not components.
    products.ts           the catalogue
    categories.ts         six categories + mega-menu structure
    site.ts               business details, storefront URLs, shipping, Impressum
    reviews.ts  faqs.ts
    imageManifest.ts      every image position on the site
  lib/                    pure logic: catalogue, format, cn, i18n, contact, newsletter
  hooks/                  useProducts (URL-synced), useFocusTrap, motion prefs
  components/
    ui/                   primitives: Button, Pill, Badge, Section, ImageSlot…
    layout/               header, mega menu, drawer, search, footer
    product/              ProductCard (the slab), rail, gallery
    catalogue/            filters + results, shared by /shop and /shop/:category
    home/                 the eleven homepage sections
    reactbits/            vendored third-party animation components
  pages/                  one file per route
  routes/paths.ts         ← the URL table. Change a URL here, once.
```

---

## The design system

Everything lives in `src/styles/tokens.css`, declared in Tailwind v4's `@theme`
block. That block does two jobs at once: it publishes each token as a CSS
custom property and generates the matching utility classes. There is no
separate config file.

**Colour.** One background family (`ink` → `slab` → `slab-sunk`), two text
weights (`bone`, `mute`) plus a quiet third (`faint`), and **exactly one action
colour** (`accent`, a grading-label gold). Status colours (`ok`, `info`, `hot`)
appear only in availability pills and never on anything clickable. Every
combination in use meets WCAG AA; the ratios are in the comments.

**The holo gradient** appears in exactly two places: the sheen that sweeps
across a product card on hover, and the graded-cards spotlight, where it runs
continuously. It is not a general-purpose accent.

**Type.** Three families, three jobs. Bricolage Grotesque for display, Geist
for body, JetBrains Mono for card metadata only — set codes, prices, grades,
cert numbers. Mono here is functional, not decorative: collectors read
identifiers as data, and `tabular-nums` is on globally so they align in
columns.

**Motion.** All durations are tokens. One `prefers-reduced-motion` block in
`base.css` zeroes them, which disables every token-driven transition and
keyframe at once — components never carry their own media query.

### The signature element

`ProductCard` is built like an acrylic grading slab: a mono label bar carrying
set code, language and grade, then the image, then name and price. On hover a
masked holo gradient sweeps diagonally across the image, as if the slab were
tilted under a light. It is CSS only — transform and opacity, compositor-only,
no JavaScript. Under reduced motion it becomes a static holo edge on the label
bar.

The label bar is not decoration. It forces the identifiers into a fixed,
always-visible slot so a grid can be scanned by set code alone.

---

## Editing content

Almost everything the client will want to change is in `src/data/`. None of it
requires touching a component.

### Adding a product

Copy an entry in `src/data/products.ts`, give it a unique `id` and `slug`, and
list its image slot ids in `imageSlots`. Those slots are added to the image
manifest automatically, so the new photos appear in `public/images/README.md`
on the next build.

A product needs at least one of `cardmarketUrl` / `ricardoUrl`. One with
neither cannot be bought anywhere and fails a check in development.

There is deliberately no stock count. Cardmarket and Ricardo are the source of
truth for what is actually available; a stale number here would be worse than
no number.

### Adding a real image

Every image position on the site is an `<ImageSlot />` reading from
`src/data/imageManifest.ts`. To swap a placeholder for a real photograph, add
two lines to its manifest entry:

```ts
src: '/images/home-hero-primary.webp',
src2x: '/images/home-hero-primary@2x.webp',
```

That is the whole change. No component edits, and no layout shift, because the
dimensions are already reserved.

`public/images/README.md` is generated from the manifest and lists every image
with its target size and a description of what it should show. That file is the
brief to send to whoever is taking the photographs.

### Changing business details

`src/data/site.ts`: contact details, storefront URLs, shipping rates and
thresholds, Instagram handle, Impressum fields, the trust-strip claims.

### Changing copy

All user-facing text is in `src/locales/en.json`. There are no hardcoded
strings in components. `de.json` and `fr.json` are stubbed with English and
carry a `_todo` marker — see `CLIENT-CONTENT-NEEDED.md`.

---

## Environment variables

All optional. Without them, both forms validate and show their success and
error states but do not send anywhere.

| Variable | Purpose |
|---|---|
| `VITE_CONTACT_ENDPOINT` | Contact form POST target |
| `VITE_NEWSLETTER_ENDPOINT` | Newsletter POST target |
| `VITE_INSTAGRAM_ENDPOINT` | JSON feed for the Instagram grid |

**Do not put a secret API key in any of these.** This is a static site; anything
in the bundle is public. Use a provider that accepts a public form endpoint
(Formspree, Web3Forms, Buttondown) or put a serverless function in front of one
that does not. `src/lib/contact.ts` and `src/lib/newsletter.ts` each list
suitable options and mark the single line that needs changing.

---

## Before launch

Read `CLIENT-CONTENT-NEEDED.md`. It is generated from the code and lists every
placeholder still in the build. Three items in it are marked **launch
blocker** — invented reviews, empty Impressum fields, and storefront URLs that
point at marketplace homepages rather than the client's seller pages.

Deployment, including SPA rewrite rules for Vercel, Netlify and Nginx, is in
`DEPLOYMENT.md`.

---

## Notes and known limits

**Social previews need prerendering.** Slack, WhatsApp and LinkedIn do not run
JavaScript, so they see the placeholder `<title>` in `index.html` rather than
the per-route Open Graph tags. Search engines render JS and are fine. The fix
is prerendering — see `DEPLOYMENT.md`.

**Lighthouse mobile.** Accessibility, Best Practices and SEO are 100 on every
route. Performance is 91–93 everywhere except the homepage, which sits at 88 on
Lighthouse's throttled mobile profile. That last gap is the cost of a
client-rendered eleven-section page: first paint waits on React mounting, and
under 4× CPU throttling that is roughly a second of script evaluation. It is
not fixable by shipping fewer bytes — the whole payload arrives in under 100 ms
in the trace. Prerendering the homepage would close it; see `DEPLOYMENT.md`.

**Vendored animation components.** `src/components/reactbits/` holds five
components installed from reactbits.dev as source. They are restyled to our
tokens and wrapped for reduced motion; their README explains what was
substituted and why (short version: two of the suggested components pull GSAP,
which costs ~72 KB gzipped for effects `motion` and CSS already do).
