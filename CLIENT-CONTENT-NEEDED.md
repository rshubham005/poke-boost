# PokéBoost — content still needed from the client

> Generated from the code by `pnpm content:needed`. Do not edit by hand —
> fill a placeholder in and re-run, and it drops off this list.

Everything below is scaffolded and working. It is showing placeholder content
until you supply the real thing. Items marked **launch blocker** should not go
live as they stand.

## Launch blockers

### 1. Reviews are invented — **launch blocker**

`src/data/reviews.ts` contains 8 placeholder testimonials. They were
written to show the shape and tone of a real review, **not** to be published as
genuine customer feedback.

Publishing invented testimonials as real is misleading, and in Switzerland it
falls under the UWG rules on unfair commercial practices. Replace them with
actual feedback from your Ricardo seller page, which publishes buyer ratings
you can quote with attribution, or from Instagram comments and DMs with the
buyer's permission.

### 2. Impressum fields are empty — **launch blocker**

Swiss businesses are legally required to publish these, and the page is
reachable from every route. All fields live in `src/data/site.ts` under
`impressum`.

| Field | Where | Note |
|---|---|---|
| `legalName` | site.ts:16 | client to supply registered legal name |
| `url` | site.ts:22 | client to confirm final domain |
| `email` | site.ts:33 | — |
| `phone` | site.ts:34 | — |
| `street` | site.ts:38 | — |
| `postalCode` | site.ts:39 | — |
| `city` | site.ts:40 | — |
| `canton` | site.ts:41 | — |
| `impressum.legalName` | site.ts | [PLACEHOLDER — registered legal name] |
| `impressum.legalForm` | site.ts | [PLACEHOLDER — e.g. Einzelunternehmen / GmbH] |
| `impressum.representative` | site.ts | [PLACEHOLDER — name of owner or managing director] |
| `impressum.uid` | site.ts | [PLACEHOLDER — CHE-000.000.000] |
| `impressum.vatNumber` | site.ts | [PLACEHOLDER — CHE-000.000.000 MWST, or "not VAT registered"] |
| `impressum.commercialRegister` | site.ts | [PLACEHOLDER — register office and entry number, if registered] |

### 3. Product links all point at the shop front page — **launch blocker**

The Ricardo storefront URL and the Instagram handle you supplied in review are
now wired in, so the site-level outbound links are correct.

What is still generic is per-product: every entry in `src/data/products.ts`
carries the same `ricardoUrl` — the shop front page — rather than a link to
that individual listing. A buyer who clicks "Buy on Ricardo" from a specific
card lands on the shop and has to find it again, which is where most of them
will give up. These are placeholder products, so this resolves itself as you
replace them with real stock: paste each listing URL into its `ricardoUrl`.

`src/data/site.ts` still holds the contact email, phone number and address as
placeholders, and they are published in the Organization structured data on
every route — so search engines are currently being told the business is at
Musterstrasse 1 on +41 00 000 00 00.

---

## Photography

**61 images needed.** The full brief — what each shot should
show, at what size — is in `public/images/README.md`, which is also generated
and is the file to send to whoever is taking the photographs.

Breakdown by page:

- product: 56
- home: 2
- where-to-buy: 2
- global: 1

Until they arrive, every position renders a labelled box showing what belongs
there. Nothing is broken and no layout will shift when the real files land.

### Assets that must come from the client or official sources

- **All product photography** — every `product-*` slot must use the client's own
  photography or a supplier asset pack licensed for resale use.
- **Logo source file** — the lockup is supplied and in use, and the favicon and
  app-icon set are generated from it by `pnpm assets:import`. A vector original
  would still be an improvement on the 1182px raster: an SVG stays crisp at any
  size and would sharpen the favicon in particular.
- **Real founder/team photography** — the About-page portrait must depict the actual
  people involved. No fabricated employee likenesses.
- **Third-party brand marks** — source Ricardo, Instagram, TWINT, Visa, Mastercard,
  Apple Pay, Klarna, Instagram, and TikTok marks from official brand kits and follow
  their usage guidelines.

### What is already in place, and what it is

28 image slots are filled. **Every one of them is AI-generated** —
see `src/assets/images/asset-manifest.md` for the prompt direction used. They were
produced deliberately brand-safe: generic unbranded card objects, no logos, no
trade dress, no Pokémon characters or card art.

They are good enough to launch on, and they are honest as *decorative* imagery.
Two carry a caveat you should act on:

- **`about-founder-portrait`** is a fictional stand-in, not a real person. An About
  page whose whole job is "here is the actual human you are buying from" is
  undermined by a synthetic face. **Replace before launch.**
- **The nine Instagram tiles** are generated scenes, not real posts. If the section
  implies a live feed, either swap in real screenshots or wire the feed up — see
  `src/lib/instagram.ts`.

Everything else (category tiles, heroes, workspace, packed order) is generic
product photography standing in for the real thing. Replacing it with photographs
of actual stock will improve the site, but nothing is misleading as it stands.

---

## Copy to review or supply

### Legal documents

Structure and headings are in place; the operative wording needs you (or your
lawyer). These live in `src/locales/en.json` under `legal`.

| Document | Section | What is needed |
|---|---|---|
| privacy | What we collect | Client to confirm the exact analytics setup, if any, and name the provider and retention period here. |
| privacy | Contact form | Client to name the form provider and where the data is stored once chosen — see src/lib/contact.ts. |
| privacy | Newsletter | Client to name the newsletter provider and its data location — see src/lib/newsletter.ts. |
| privacy | Changes | Client to add a "last updated" date once the final copy is approved. |
| terms | Scope | Client or their lawyer to confirm this scoping is correct for the business structure. |
| terms | Limitation of liability | Client or their lawyer to supply the operative liability wording for Swiss law. |
| terms | Governing law | Client to confirm the place of jurisdiction (usually the company seat). |
| shipping | Rates | Client to confirm rates, and to add tracked and express options if offered. |
| shipping | Returns | Client to confirm the returns window and any conditions beyond the platform policies. |

All four legal pages are set to `noindex` while they are drafts. Flip
`draft={false}` on each page component once the copy is final.

### FAQ answers

2 answer(s) in `src/data/faqs.ts` need a decision from you:

- **Can you submit cards for grading on my behalf?** — [PLACEHOLDER — client to confirm whether a grading submission service is offered, and on what terms.]
- **Can I return something I simply changed my mind about?** — [PLACEHOLDER — client to confirm the returns window and conditions.]

### About page

`about.founder.signature` in `src/locales/en.json` is a placeholder for your
name and a line about you. The rest of the About copy is written but is our
interpretation of the business — read it and correct anything that is not true.

The stats row (years collecting, orders shipped, cards graded) is switched off
in `src/data/site.ts` → `stats.enabled: false`. Turn it on **only** if you can
supply real numbers. Invented figures on the page whose job is trust would work
against the rest of it.

### Product catalogue

`src/data/products.ts` holds 28 products across all six categories. They are
realistic in shape — real set codes, plausible prices, correctly formatted cert
numbers — but **none of them are real listings**. Every one needs to be replaced
with or confirmed against your actual stock before launch.

Cert numbers especially: the page tells buyers to verify them on the grading
company database, so a number that does not resolve is worse than no number.

---

## Translation

`en.json` holds **415 strings**.

| Locale | Status |
|---|---|
| `en` | ✅ source |
| `de` | ✅ translated — 415 strings |
| `fr` | ✅ translated — 415 strings |

All locales are translated. Two things worth knowing if you edit them:

- **German uses Swiss orthography** — `ss` throughout, never `ß`. A German
  reader will not mind; a Swiss one notices immediately.
- **Keys must stay in step.** Every `{{placeholder}}` and every `_other`
  plural key has to survive translation, or that string renders broken. If
  you add a string to `en.json`, add it to `de.json` and `fr.json` too —
  a missing key silently falls back to English.

Terms left in English on purpose: platform names (Ricardo, Instagram,
TWINT), graders (PSA, BGS, CGC, ACE), and the TCG vocabulary both language
communities actually use — display, booster, Elite Trainer Box, toploader,
sleeve, slab, Near Mint.

Note the UI language is separate from a product's card language — a
German-speaking collector often wants Japanese cards, and the catalogue filters
on that independently.

---

## Configuration

| What | Where | Currently |
|---|---|---|
| Canonical domain | `src/data/site.ts` → `url` | `https://pokeboost.ch` |
| Contact form endpoint | `VITE_CONTACT_ENDPOINT` | unset — form is stubbed |
| Newsletter endpoint | `VITE_NEWSLETTER_ENDPOINT` | unset — form is stubbed |
| Instagram feed | `VITE_INSTAGRAM_ENDPOINT` | unset — nine fixed image slots |

Both forms validate and show their success and error states today; they just do
not send anywhere. See `src/lib/contact.ts` and `src/lib/newsletter.ts` — each
lists suitable providers and the one line that needs changing.

The canonical domain feeds `sitemap.xml`, the canonical tags and the JSON-LD, so
it must be right before the site is submitted to any search engine.
