# PokéBoost — image assets required

> Generated from `src/data/imageManifest.ts`. Do not edit by hand —
> run `pnpm assets:manifest` (or `pnpm build`) to regenerate.

**33 of 33 images still needed.**

## How to supply an image

1. Export at the **1x dimensions** listed below, plus a **2x** version at double size.
2. Name the files `<slot-id>.webp` and `<slot-id>@2x.webp` and put them in `public/images/`.
3. Open `src/data/imageManifest.ts`, find the matching entry, and add two lines:

   ```ts
   src: '/images/<slot-id>.webp',
   src2x: '/images/<slot-id>@2x.webp',
   ```

That is the whole change. No component edits, and the layout will not shift, because
the dimensions are already reserved in the page.

**Format** — WebP preferred (AVIF is fine too), quality around 80. Logos as SVG.

**Lighting** — shoot dark. The site background is `#0B0D12`; product lit against a
white background will look pasted on. Warm key light suits the gold accent.

**Rights** — please supply photography you own or are licensed to use. Photographs of
sealed product you physically hold are exactly right. Please do **not** send official
Pokémon key art, logos, or promotional renders — that artwork belongs to Nintendo,
Creatures and GAME FREAK and cannot be used in the site design.

---

## Global — used sitewide

2 images.

### Open Graph default

- **Slot id:** `global-og-default`
- **Size (1x):** 1200 × 630 px — supply 2x at 2400 × 1260
- **Aspect ratio:** 1.91/1
- **Status:** ⬜ needed

**What it should show:** Social share image used when no page-specific OG image exists. Wordmark on a dark ground with two or three sealed displays arranged flat-lay. Leave the right third clear for text overlay.

### PokeBoost wordmark

- **Slot id:** `global-logo-wordmark`
- **Size (1x):** 480 × 160 px — supply 2x at 960 × 320
- **Aspect ratio:** 3/1
- **Status:** ⬜ needed

**What it should show:** Primary wordmark, SVG preferred, light-on-dark. Must include a transparent-background variant. No Pokemon trade dress.

---

## Home page

18 images.

### Hero — headline product shot

- **Slot id:** `home-hero-primary`
- **Size (1x):** 1600 × 900 px — supply 2x at 3200 × 1800
- **Aspect ratio:** 16/9
- **Above the fold** — loads first and drives the page score. Prioritise its quality.
- **Status:** ⬜ needed

**What it should show:** The single most important photograph on the site. Three to five sealed displays stacked and angled under hard directional light on a dark surface, one graded slab leaning in the foreground. Shot dark and moody, warm key light from the upper left to echo the gold accent. Must survive a text overlay on the left third at mobile widths.

### Category tile — Displays

- **Slot id:** `home-category-displays`
- **Size (1x):** 1200 × 675 px — supply 2x at 2400 × 1350
- **Aspect ratio:** 16/9
- **Status:** ⬜ needed

**What it should show:** Hero tile, spans two rows. A row of sealed booster boxes shot straight on, edges aligned, filling the frame. Dark background, no props.

### Category tile — Elite Trainer Boxes

- **Slot id:** `home-category-etbs`
- **Size (1x):** 800 × 800 px — supply 2x at 1600 × 1600
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** One sealed ETB at a three-quarter angle, centred, dark ground, single soft key light.

### Category tile — Booster packs

- **Slot id:** `home-category-boosters`
- **Size (1x):** 800 × 800 px — supply 2x at 1600 × 1600
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** A loose fan of sealed booster packs overlapping, shot from directly above.

### Category tile — Single cards

- **Slot id:** `home-category-singles`
- **Size (1x):** 800 × 800 px — supply 2x at 1600 × 1600
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Three or four sleeved single cards in a slight overlapping stack on a dark mat, shot from above, backs or edges visible rather than character art.

### Category tile — Accessories

- **Slot id:** `home-category-accessories`
- **Size (1x):** 800 × 800 px — supply 2x at 1600 × 1600
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Sleeves, a deck box and a playmat corner arranged as a flat-lay on a dark surface.

### Category tile — Graded cards

- **Slot id:** `home-category-graded`
- **Size (1x):** 800 × 1000 px — supply 2x at 1600 × 2000
- **Aspect ratio:** 4/5
- **Status:** ⬜ needed

**What it should show:** Tall tile, spans two rows. Two or three graded slabs standing upright, slightly overlapping, lit so the acrylic catches a highlight down one edge. Label headers must be legible.

### Cardmarket logo lockup

- **Slot id:** `home-wtb-cardmarket`
- **Size (1x):** 600 × 200 px — supply 2x at 1200 × 400
- **Aspect ratio:** 3/1
- **Status:** ⬜ needed

**What it should show:** Cardmarket logo supplied by the client, cleared for use, light-on-dark or with transparent background. SVG preferred.

### Ricardo logo lockup

- **Slot id:** `home-wtb-ricardo`
- **Size (1x):** 600 × 200 px — supply 2x at 1200 × 400
- **Aspect ratio:** 3/1
- **Status:** ⬜ needed

**What it should show:** Ricardo logo supplied by the client, cleared for use, light-on-dark or with transparent background. SVG preferred.

### Instagram tile 1

- **Slot id:** `home-instagram-1`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 2

- **Slot id:** `home-instagram-2`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 3

- **Slot id:** `home-instagram-3`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 4

- **Slot id:** `home-instagram-4`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 5

- **Slot id:** `home-instagram-5`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 6

- **Slot id:** `home-instagram-6`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 7

- **Slot id:** `home-instagram-7`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 8

- **Slot id:** `home-instagram-8`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 9

- **Slot id:** `home-instagram-9`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

---

## Category landing pages

6 images.

### Category hero — Displays

- **Slot id:** `category-displays-hero`
- **Size (1x):** 1680 × 720 px — supply 2x at 3360 × 1440
- **Aspect ratio:** 21/9
- **Status:** ⬜ needed

**What it should show:** Wide hero band for the Displays category page. Sealed booster boxes lined up in a shallow depth-of-field row. Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.

### Category hero — Elite Trainer Boxes

- **Slot id:** `category-etbs-hero`
- **Size (1x):** 1680 × 720 px — supply 2x at 3360 × 1440
- **Aspect ratio:** 21/9
- **Status:** ⬜ needed

**What it should show:** Wide hero band for the Elite Trainer Boxes category page. Several sealed ETBs stacked at staggered heights. Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.

### Category hero — Booster Packs

- **Slot id:** `category-boosters-hero`
- **Size (1x):** 1680 × 720 px — supply 2x at 3360 × 1440
- **Aspect ratio:** 21/9
- **Status:** ⬜ needed

**What it should show:** Wide hero band for the Booster Packs category page. Sealed packs spread in an overlapping arc across the frame. Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.

### Category hero — Accessories

- **Slot id:** `category-accessories-hero`
- **Size (1x):** 1680 × 720 px — supply 2x at 3360 × 1440
- **Aspect ratio:** 21/9
- **Status:** ⬜ needed

**What it should show:** Wide hero band for the Accessories category page. Sleeves, binders and deck boxes arranged as a wide flat-lay. Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.

### Category hero — Single Cards

- **Slot id:** `category-singles-hero`
- **Size (1x):** 1680 × 720 px — supply 2x at 3360 × 1440
- **Aspect ratio:** 21/9
- **Status:** ⬜ needed

**What it should show:** Wide hero band for the Single Cards category page. Sleeved singles laid out in a loose grid on a dark mat. Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.

### Category hero — Graded Cards

- **Slot id:** `category-graded-hero`
- **Size (1x):** 1680 × 720 px — supply 2x at 3360 × 1440
- **Aspect ratio:** 21/9
- **Status:** ⬜ needed

**What it should show:** Wide hero band for the Graded Cards category page. A row of graded slabs standing upright, label headers legible. Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.

---

## About page

4 images.

### About — origin band

- **Slot id:** `about-story-origin`
- **Size (1x):** 900 × 1125 px — supply 2x at 1800 × 2250
- **Aspect ratio:** 4/5
- **Status:** ⬜ needed

**What it should show:** Personal, not product. The owner's own early collection: a well-thumbed binder open on a table, or childhood cards in a shoebox. Warm, slightly imperfect, natural light. This is the image that makes the brand feel like a person.

### About — sourcing band

- **Slot id:** `about-story-sourcing`
- **Size (1x):** 900 × 1125 px — supply 2x at 1800 × 2250
- **Aspect ratio:** 4/5
- **Status:** ⬜ needed

**What it should show:** Sealed cases still on the pallet or in shipping cartons, being opened and checked. Shows where stock comes from.

### About — founder portrait

- **Slot id:** `about-founder-portrait`
- **Size (1x):** 900 × 1125 px — supply 2x at 1800 × 2250
- **Aspect ratio:** 4/5
- **Status:** ⬜ needed

**What it should show:** Half-length portrait of the owner in the workspace, holding or standing beside stock. Direct eye contact, natural light, no studio backdrop. Candid beats corporate.

### About — packing bench

- **Slot id:** `about-workspace`
- **Size (1x):** 1400 × 788 px — supply 2x at 2800 × 1576
- **Aspect ratio:** 16/9
- **Status:** ⬜ needed

**What it should show:** The dispatch bench mid-work: mailers, bubble wrap, a stack of orders labelled and ready. Evidence of a real operation.

---

## Where to buy

3 images.

### Cardmarket storefront screenshot

- **Slot id:** `wtb-cardmarket-storefront`
- **Size (1x):** 1400 × 788 px — supply 2x at 2800 × 1576
- **Aspect ratio:** 16/9
- **Status:** ⬜ needed

**What it should show:** Screenshot of the client's actual Cardmarket seller page, cropped to the listing area and seller rating. Shows buyers exactly what they will land on.

### Ricardo storefront screenshot

- **Slot id:** `wtb-ricardo-storefront`
- **Size (1x):** 1400 × 788 px — supply 2x at 2800 × 1576
- **Aspect ratio:** 16/9
- **Status:** ⬜ needed

**What it should show:** Screenshot of the client's actual Ricardo seller page, cropped to listings and rating badge.

### Packed order

- **Slot id:** `wtb-packed-order`
- **Size (1x):** 900 × 1125 px — supply 2x at 1800 × 2250
- **Aspect ratio:** 4/5
- **Status:** ⬜ needed

**What it should show:** A dispatched order as the buyer receives it: card in a sleeve and toploader, taped into a rigid mailer. Proves the packing standard claimed in the copy.

---

## Checklist

- [ ] `global-og-default` — Open Graph default (1200×630)
- [ ] `global-logo-wordmark` — PokeBoost wordmark (480×160)
- [ ] `home-hero-primary` — Hero — headline product shot (1600×900)
- [ ] `home-category-displays` — Category tile — Displays (1200×675)
- [ ] `home-category-etbs` — Category tile — Elite Trainer Boxes (800×800)
- [ ] `home-category-boosters` — Category tile — Booster packs (800×800)
- [ ] `home-category-singles` — Category tile — Single cards (800×800)
- [ ] `home-category-accessories` — Category tile — Accessories (800×800)
- [ ] `home-category-graded` — Category tile — Graded cards (800×1000)
- [ ] `home-wtb-cardmarket` — Cardmarket logo lockup (600×200)
- [ ] `home-wtb-ricardo` — Ricardo logo lockup (600×200)
- [ ] `home-instagram-1` — Instagram tile 1 (600×600)
- [ ] `home-instagram-2` — Instagram tile 2 (600×600)
- [ ] `home-instagram-3` — Instagram tile 3 (600×600)
- [ ] `home-instagram-4` — Instagram tile 4 (600×600)
- [ ] `home-instagram-5` — Instagram tile 5 (600×600)
- [ ] `home-instagram-6` — Instagram tile 6 (600×600)
- [ ] `home-instagram-7` — Instagram tile 7 (600×600)
- [ ] `home-instagram-8` — Instagram tile 8 (600×600)
- [ ] `home-instagram-9` — Instagram tile 9 (600×600)
- [ ] `category-displays-hero` — Category hero — Displays (1680×720)
- [ ] `category-etbs-hero` — Category hero — Elite Trainer Boxes (1680×720)
- [ ] `category-boosters-hero` — Category hero — Booster Packs (1680×720)
- [ ] `category-accessories-hero` — Category hero — Accessories (1680×720)
- [ ] `category-singles-hero` — Category hero — Single Cards (1680×720)
- [ ] `category-graded-hero` — Category hero — Graded Cards (1680×720)
- [ ] `about-story-origin` — About — origin band (900×1125)
- [ ] `about-story-sourcing` — About — sourcing band (900×1125)
- [ ] `about-founder-portrait` — About — founder portrait (900×1125)
- [ ] `about-workspace` — About — packing bench (1400×788)
- [ ] `wtb-cardmarket-storefront` — Cardmarket storefront screenshot (1400×788)
- [ ] `wtb-ricardo-storefront` — Ricardo storefront screenshot (1400×788)
- [ ] `wtb-packed-order` — Packed order (900×1125)
