# PokéBoost — image assets required

> Generated from `src/data/imageManifest.ts`. Do not edit by hand —
> run `pnpm assets:manifest` (or `pnpm build`) to regenerate.

**61 of 89 images still needed.**

## How to supply an image

1. Export at the **1x dimensions** listed below, plus a **2x** version at double size.
2. Name files `<slot-id>-<width>x<height>.webp`; put doubled dimensions in the 2x
   filename, and place them in `public/images/generated/`.
3. Open `src/data/imageManifest.ts`, find the matching entry, and add two lines:

   ```ts
   src: '/images/generated/<slot-id>-<width>x<height>.webp',
   src2x: '/images/generated/<slot-id>-<2x-width>x<2x-height>.webp',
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

### PokeBoost logo lockup

- **Slot id:** `global-logo-wordmark`
- **Size (1x):** 1182 × 918 px — supply 2x at 2364 × 1836
- **Aspect ratio:** 1182/918
- **Status:** ✅ supplied

**What it should show:** The brand lockup, supplied by the client. Needs a transparent background: the site chrome is #0B0D12, and the original arrived on solid white. An SVG original would be better than this raster if one exists.

---

## Home page

18 images.

### Hero — headline product shot

- **Slot id:** `home-hero-primary`
- **Size (1x):** 1600 × 900 px — supply 2x at 3200 × 1800
- **Aspect ratio:** 16/9
- **Above the fold** — loads first and drives the page score. Prioritise its quality.
- **Status:** ✅ supplied

**What it should show:** The single most important photograph on the site. Three to five sealed displays stacked and angled under hard directional light on a dark surface, one graded slab leaning in the foreground. Shot dark and moody, warm key light from the upper left to echo the gold accent. Must survive a text overlay on the left third at mobile widths.

### Category tile — Displays

- **Slot id:** `home-category-displays`
- **Size (1x):** 1200 × 675 px — supply 2x at 2400 × 1350
- **Aspect ratio:** 16/9
- **Status:** ✅ supplied

**What it should show:** Hero tile, spans two rows. A row of sealed booster boxes shot straight on, edges aligned, filling the frame. Dark background, no props.

### Category tile — Elite Trainer Boxes

- **Slot id:** `home-category-etbs`
- **Size (1x):** 800 × 800 px — supply 2x at 1600 × 1600
- **Aspect ratio:** 1/1
- **Status:** ✅ supplied

**What it should show:** One sealed ETB at a three-quarter angle, centred, dark ground, single soft key light.

### Category tile — Booster packs

- **Slot id:** `home-category-boosters`
- **Size (1x):** 800 × 800 px — supply 2x at 1600 × 1600
- **Aspect ratio:** 1/1
- **Status:** ✅ supplied

**What it should show:** A loose fan of sealed booster packs overlapping, shot from directly above.

### Category tile — Single cards

- **Slot id:** `home-category-singles`
- **Size (1x):** 800 × 800 px — supply 2x at 1600 × 1600
- **Aspect ratio:** 1/1
- **Status:** ✅ supplied

**What it should show:** Three or four sleeved single cards in a slight overlapping stack on a dark mat, shot from above, backs or edges visible rather than character art.

### Category tile — Accessories

- **Slot id:** `home-category-accessories`
- **Size (1x):** 800 × 800 px — supply 2x at 1600 × 1600
- **Aspect ratio:** 1/1
- **Status:** ✅ supplied

**What it should show:** Sleeves, a deck box and a playmat corner arranged as a flat-lay on a dark surface.

### Category tile — Graded cards

- **Slot id:** `home-category-graded`
- **Size (1x):** 800 × 1000 px — supply 2x at 1600 × 2000
- **Aspect ratio:** 4/5
- **Status:** ✅ supplied

**What it should show:** Tall tile, spans two rows. Two or three graded slabs standing upright, slightly overlapping, lit so the acrylic catches a highlight down one edge. Label headers must be legible.

### Instagram logo lockup

- **Slot id:** `home-wtb-instagram`
- **Size (1x):** 600 × 200 px — supply 2x at 1200 × 400
- **Aspect ratio:** 3/1
- **Status:** ⬜ needed

**What it should show:** Instagram wordmark from the official Meta brand kit, light-on-dark or transparent. Follow their brand guidelines — the glyph may not be recoloured or stretched. SVG preferred.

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
- **Status:** ✅ supplied

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 2

- **Slot id:** `home-instagram-2`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ✅ supplied

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 3

- **Slot id:** `home-instagram-3`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ✅ supplied

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 4

- **Slot id:** `home-instagram-4`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ✅ supplied

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 5

- **Slot id:** `home-instagram-5`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ✅ supplied

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 6

- **Slot id:** `home-instagram-6`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ✅ supplied

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 7

- **Slot id:** `home-instagram-7`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ✅ supplied

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 8

- **Slot id:** `home-instagram-8`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ✅ supplied

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

### Instagram tile 9

- **Slot id:** `home-instagram-9`
- **Size (1x):** 600 × 600 px — supply 2x at 1200 × 1200
- **Aspect ratio:** 1/1
- **Status:** ✅ supplied

**What it should show:** Square crop of a recent Instagram post — new stock arrivals, pack openings, packed orders ready for dispatch. Replace with a live feed later; see src/lib/instagram.ts.

---

## Category landing pages

6 images.

### Category hero — Displays

- **Slot id:** `category-displays-hero`
- **Size (1x):** 1680 × 720 px — supply 2x at 3360 × 1440
- **Aspect ratio:** 21/9
- **Status:** ✅ supplied

**What it should show:** Wide hero band for the Displays category page. Sealed booster boxes lined up in a shallow depth-of-field row. Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.

### Category hero — Elite Trainer Boxes

- **Slot id:** `category-etbs-hero`
- **Size (1x):** 1680 × 720 px — supply 2x at 3360 × 1440
- **Aspect ratio:** 21/9
- **Status:** ✅ supplied

**What it should show:** Wide hero band for the Elite Trainer Boxes category page. Several sealed ETBs stacked at staggered heights. Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.

### Category hero — Booster Packs

- **Slot id:** `category-boosters-hero`
- **Size (1x):** 1680 × 720 px — supply 2x at 3360 × 1440
- **Aspect ratio:** 21/9
- **Status:** ✅ supplied

**What it should show:** Wide hero band for the Booster Packs category page. Sealed packs spread in an overlapping arc across the frame. Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.

### Category hero — Accessories

- **Slot id:** `category-accessories-hero`
- **Size (1x):** 1680 × 720 px — supply 2x at 3360 × 1440
- **Aspect ratio:** 21/9
- **Status:** ✅ supplied

**What it should show:** Wide hero band for the Accessories category page. Sleeves, binders and deck boxes arranged as a wide flat-lay. Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.

### Category hero — Single Cards

- **Slot id:** `category-singles-hero`
- **Size (1x):** 1680 × 720 px — supply 2x at 3360 × 1440
- **Aspect ratio:** 21/9
- **Status:** ✅ supplied

**What it should show:** Wide hero band for the Single Cards category page. Sleeved singles laid out in a loose grid on a dark mat. Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.

### Category hero — Graded Cards

- **Slot id:** `category-graded-hero`
- **Size (1x):** 1680 × 720 px — supply 2x at 3360 × 1440
- **Aspect ratio:** 21/9
- **Status:** ✅ supplied

**What it should show:** Wide hero band for the Graded Cards category page. A row of graded slabs standing upright, label headers legible. Dark ground, warm directional light, composition weighted to the right so the heading sits clear on the left.

---

## Product photography

56 images.

### Pokémon Destined Rivals Display Box (SV10) — German — main

- **Slot id:** `product-p-001-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Destined Rivals Display Box (SV10) — German.

### Pokémon Destined Rivals Display Box (SV10) — German — alt

- **Slot id:** `product-p-001-alt`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Second angle: three-quarter view showing the depth and side of the box, or the reverse of the packaging. Same lighting setup as the main shot. Product: Pokémon Destined Rivals Display Box (SV10) — German.

### Pokémon Destined Rivals Display Box (SV10) — German — detail

- **Slot id:** `product-p-001-detail`
- **Size (1x):** 900 × 900 px — supply 2x at 1800 × 1800
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Close macro of the specific flaw or feature named in the product description (edge whitening, print line, centring). Buyers should be able to judge the condition claim for themselves. Product: Pokémon Destined Rivals Display Box (SV10) — German.

### Pokémon Journey Together Display Box (SV09) — English — main

- **Slot id:** `product-p-002-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Journey Together Display Box (SV09) — English.

### Pokémon Journey Together Display Box (SV09) — English — alt

- **Slot id:** `product-p-002-alt`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Second angle: three-quarter view showing the depth and side of the box, or the reverse of the packaging. Same lighting setup as the main shot. Product: Pokémon Journey Together Display Box (SV09) — English.

### Pokémon Surging Sparks Display Box (SV08) — French — main

- **Slot id:** `product-p-003-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Surging Sparks Display Box (SV08) — French.

### Pokémon Surging Sparks Display Box (SV08) — French — alt

- **Slot id:** `product-p-003-alt`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Second angle: three-quarter view showing the depth and side of the box, or the reverse of the packaging. Same lighting setup as the main shot. Product: Pokémon Surging Sparks Display Box (SV08) — French.

### Pokémon Mega Brave Display Box (M02) — Japanese — main

- **Slot id:** `product-p-004-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Mega Brave Display Box (M02) — Japanese.

### Pokémon Mega Brave Display Box (M02) — Japanese — alt

- **Slot id:** `product-p-004-alt`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Second angle: three-quarter view showing the depth and side of the box, or the reverse of the packaging. Same lighting setup as the main shot. Product: Pokémon Mega Brave Display Box (M02) — Japanese.

### Pokémon Mega Brave Display Box (M02) — Japanese — detail

- **Slot id:** `product-p-004-detail`
- **Size (1x):** 900 × 900 px — supply 2x at 1800 × 1800
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Close macro of the specific flaw or feature named in the product description (edge whitening, print line, centring). Buyers should be able to judge the condition claim for themselves. Product: Pokémon Mega Brave Display Box (M02) — Japanese.

### Pokémon Stellar Crown Display Box (SV07) — English — main

- **Slot id:** `product-p-005-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Stellar Crown Display Box (SV07) — English.

### Pokémon Crown Zenith Display Box (SWSH12.5) — German — main

- **Slot id:** `product-p-006-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Crown Zenith Display Box (SWSH12.5) — German.

### Pokémon Crown Zenith Display Box (SWSH12.5) — German — alt

- **Slot id:** `product-p-006-alt`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Second angle: three-quarter view showing the depth and side of the box, or the reverse of the packaging. Same lighting setup as the main shot. Product: Pokémon Crown Zenith Display Box (SWSH12.5) — German.

### Pokémon Destined Rivals Elite Trainer Box (SV10) — English — main

- **Slot id:** `product-p-007-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Destined Rivals Elite Trainer Box (SV10) — English.

### Pokémon Destined Rivals Elite Trainer Box (SV10) — English — alt

- **Slot id:** `product-p-007-alt`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Second angle: three-quarter view showing the depth and side of the box, or the reverse of the packaging. Same lighting setup as the main shot. Product: Pokémon Destined Rivals Elite Trainer Box (SV10) — English.

### Pokémon Journey Together Elite Trainer Box (SV09) — German — main

- **Slot id:** `product-p-008-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Journey Together Elite Trainer Box (SV09) — German.

### Pokémon Journey Together Elite Trainer Box (SV09) — German — alt

- **Slot id:** `product-p-008-alt`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Second angle: three-quarter view showing the depth and side of the box, or the reverse of the packaging. Same lighting setup as the main shot. Product: Pokémon Journey Together Elite Trainer Box (SV09) — German.

### Pokémon Surging Sparks Elite Trainer Box (SV08) — English — main

- **Slot id:** `product-p-009-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Surging Sparks Elite Trainer Box (SV08) — English.

### Pokémon Terastal Festival Gift Box (SV8a) — Japanese — main

- **Slot id:** `product-p-010-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Terastal Festival Gift Box (SV8a) — Japanese.

### Pokémon Terastal Festival Gift Box (SV8a) — Japanese — alt

- **Slot id:** `product-p-010-alt`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Second angle: three-quarter view showing the depth and side of the box, or the reverse of the packaging. Same lighting setup as the main shot. Product: Pokémon Terastal Festival Gift Box (SV8a) — Japanese.

### Pokémon Destined Rivals Booster Pack (SV10) — English — main

- **Slot id:** `product-p-011-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Destined Rivals Booster Pack (SV10) — English.

### Pokémon Destined Rivals Booster Bundle, 6 packs (SV10) — German — main

- **Slot id:** `product-p-012-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Destined Rivals Booster Bundle, 6 packs (SV10) — German.

### Pokémon Destined Rivals Booster Bundle, 6 packs (SV10) — German — alt

- **Slot id:** `product-p-012-alt`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Second angle: three-quarter view showing the depth and side of the box, or the reverse of the packaging. Same lighting setup as the main shot. Product: Pokémon Destined Rivals Booster Bundle, 6 packs (SV10) — German.

### Pokémon Mega Brave Booster Pack (M02) — Japanese — main

- **Slot id:** `product-p-013-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Mega Brave Booster Pack (M02) — Japanese.

### Pokémon Journey Together Booster Bundle, 12 packs (SV09) — English — main

- **Slot id:** `product-p-014-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pokémon Journey Together Booster Bundle, 12 packs (SV09) — English.

### Charizard ex Special Illustration Rare (SV03) — English — main

- **Slot id:** `product-p-015-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Charizard ex Special Illustration Rare (SV03) — English.

### Charizard ex Special Illustration Rare (SV03) — English — back

- **Slot id:** `product-p-015-back`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Reverse of the card, shot flat and square. This is what buyers examine for edge whitening, so shoot it sharp and evenly lit — no glare across the surface. Product: Charizard ex Special Illustration Rare (SV03) — English.

### Charizard ex Special Illustration Rare (SV03) — English — detail

- **Slot id:** `product-p-015-detail`
- **Size (1x):** 900 × 900 px — supply 2x at 1800 × 1800
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Close macro of the specific flaw or feature named in the product description (edge whitening, print line, centring). Buyers should be able to judge the condition claim for themselves. Product: Charizard ex Special Illustration Rare (SV03) — English.

### Pikachu ex Alternate Art (SV08) — Japanese — main

- **Slot id:** `product-p-016-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pikachu ex Alternate Art (SV08) — Japanese.

### Pikachu ex Alternate Art (SV08) — Japanese — back

- **Slot id:** `product-p-016-back`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Reverse of the card, shot flat and square. This is what buyers examine for edge whitening, so shoot it sharp and evenly lit — no glare across the surface. Product: Pikachu ex Alternate Art (SV08) — Japanese.

### Umbreon VMAX Alternate Art (SWSH07) — German — main

- **Slot id:** `product-p-017-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Umbreon VMAX Alternate Art (SWSH07) — German.

### Umbreon VMAX Alternate Art (SWSH07) — German — back

- **Slot id:** `product-p-017-back`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Reverse of the card, shot flat and square. This is what buyers examine for edge whitening, so shoot it sharp and evenly lit — no glare across the surface. Product: Umbreon VMAX Alternate Art (SWSH07) — German.

### Umbreon VMAX Alternate Art (SWSH07) — German — detail

- **Slot id:** `product-p-017-detail`
- **Size (1x):** 900 × 900 px — supply 2x at 1800 × 1800
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Close macro of the specific flaw or feature named in the product description (edge whitening, print line, centring). Buyers should be able to judge the condition claim for themselves. Product: Umbreon VMAX Alternate Art (SWSH07) — German.

### Gardevoir ex Special Illustration Rare (SV04) — French — main

- **Slot id:** `product-p-018-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Gardevoir ex Special Illustration Rare (SV04) — French.

### Gardevoir ex Special Illustration Rare (SV04) — French — back

- **Slot id:** `product-p-018-back`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Reverse of the card, shot flat and square. This is what buyers examine for edge whitening, so shoot it sharp and evenly lit — no glare across the surface. Product: Gardevoir ex Special Illustration Rare (SV04) — French.

### Mew ex Full Art (SV03.5) — Italian — main

- **Slot id:** `product-p-019-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Mew ex Full Art (SV03.5) — Italian.

### Iron Valiant ex Full Art (SV05) — Spanish — main

- **Slot id:** `product-p-020-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Iron Valiant ex Full Art (SV05) — Spanish.

### Iron Valiant ex Full Art (SV05) — Spanish — back

- **Slot id:** `product-p-020-back`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Reverse of the card, shot flat and square. This is what buyers examine for edge whitening, so shoot it sharp and evenly lit — no glare across the surface. Product: Iron Valiant ex Full Art (SV05) — Spanish.

### Charizard ex Special Illustration Rare (SV03) — PSA 10 — main

- **Slot id:** `product-p-021-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Charizard ex Special Illustration Rare (SV03) — PSA 10.

### Charizard ex Special Illustration Rare (SV03) — PSA 10 — back

- **Slot id:** `product-p-021-back`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Reverse of the card, shot flat and square. This is what buyers examine for edge whitening, so shoot it sharp and evenly lit — no glare across the surface. Product: Charizard ex Special Illustration Rare (SV03) — PSA 10.

### Charizard ex Special Illustration Rare (SV03) — PSA 10 — label

- **Slot id:** `product-p-021-label`
- **Size (1x):** 900 × 900 px — supply 2x at 1800 × 1800
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Macro of the grading slab label showing grader, grade and certification number clearly legible. This is the image that lets a buyer verify the cert before purchase. Product: Charizard ex Special Illustration Rare (SV03) — PSA 10.

### Umbreon VMAX Alternate Art (SWSH07) — BGS 9.5 — main

- **Slot id:** `product-p-022-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Umbreon VMAX Alternate Art (SWSH07) — BGS 9.5.

### Umbreon VMAX Alternate Art (SWSH07) — BGS 9.5 — back

- **Slot id:** `product-p-022-back`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Reverse of the card, shot flat and square. This is what buyers examine for edge whitening, so shoot it sharp and evenly lit — no glare across the surface. Product: Umbreon VMAX Alternate Art (SWSH07) — BGS 9.5.

### Umbreon VMAX Alternate Art (SWSH07) — BGS 9.5 — label

- **Slot id:** `product-p-022-label`
- **Size (1x):** 900 × 900 px — supply 2x at 1800 × 1800
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Macro of the grading slab label showing grader, grade and certification number clearly legible. This is the image that lets a buyer verify the cert before purchase. Product: Umbreon VMAX Alternate Art (SWSH07) — BGS 9.5.

### Pikachu ex Alternate Art (SV08) — CGC 10 — main

- **Slot id:** `product-p-023-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Pikachu ex Alternate Art (SV08) — CGC 10.

### Pikachu ex Alternate Art (SV08) — CGC 10 — back

- **Slot id:** `product-p-023-back`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Reverse of the card, shot flat and square. This is what buyers examine for edge whitening, so shoot it sharp and evenly lit — no glare across the surface. Product: Pikachu ex Alternate Art (SV08) — CGC 10.

### Pikachu ex Alternate Art (SV08) — CGC 10 — label

- **Slot id:** `product-p-023-label`
- **Size (1x):** 900 × 900 px — supply 2x at 1800 × 1800
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Macro of the grading slab label showing grader, grade and certification number clearly legible. This is the image that lets a buyer verify the cert before purchase. Product: Pikachu ex Alternate Art (SV08) — CGC 10.

### Gardevoir ex Special Illustration Rare (SV04) — ACE 10 — main

- **Slot id:** `product-p-024-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Gardevoir ex Special Illustration Rare (SV04) — ACE 10.

### Gardevoir ex Special Illustration Rare (SV04) — ACE 10 — back

- **Slot id:** `product-p-024-back`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Reverse of the card, shot flat and square. This is what buyers examine for edge whitening, so shoot it sharp and evenly lit — no glare across the surface. Product: Gardevoir ex Special Illustration Rare (SV04) — ACE 10.

### Gardevoir ex Special Illustration Rare (SV04) — ACE 10 — label

- **Slot id:** `product-p-024-label`
- **Size (1x):** 900 × 900 px — supply 2x at 1800 × 1800
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Macro of the grading slab label showing grader, grade and certification number clearly legible. This is the image that lets a buyer verify the cert before purchase. Product: Gardevoir ex Special Illustration Rare (SV04) — ACE 10.

### Mew ex Full Art (SV03.5) — PSA 9 — main

- **Slot id:** `product-p-025-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Mew ex Full Art (SV03.5) — PSA 9.

### Mew ex Full Art (SV03.5) — PSA 9 — label

- **Slot id:** `product-p-025-label`
- **Size (1x):** 900 × 900 px — supply 2x at 1800 × 1800
- **Aspect ratio:** 1/1
- **Status:** ⬜ needed

**What it should show:** Macro of the grading slab label showing grader, grade and certification number clearly legible. This is the image that lets a buyer verify the cert before purchase. Product: Mew ex Full Art (SV03.5) — PSA 9.

### Standard Card Sleeves, 100 pack — Matte Black — main

- **Slot id:** `product-p-026-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Standard Card Sleeves, 100 pack — Matte Black.

### Acrylic Display Case — Booster Box — main

- **Slot id:** `product-p-027-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Acrylic Display Case — Booster Box.

### Acrylic Display Case — Booster Box — alt

- **Slot id:** `product-p-027-alt`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Second angle: three-quarter view showing the depth and side of the box, or the reverse of the packaging. Same lighting setup as the main shot. Product: Acrylic Display Case — Booster Box.

### Semi-Rigid Card Holders, 50 pack — main

- **Slot id:** `product-p-028-main`
- **Size (1x):** 900 × 1200 px — supply 2x at 1800 × 2400
- **Aspect ratio:** 3/4
- **Status:** ⬜ needed

**What it should show:** Primary product shot, front on, filling the frame. Dark ground, single warm key light from upper left. For sealed product photograph the actual box you hold. For graded cards photograph the whole slab including the label header — the label is part of the design. Product: Semi-Rigid Card Holders, 50 pack.

---

## About page

4 images.

### About — origin band

- **Slot id:** `about-story-origin`
- **Size (1x):** 900 × 1125 px — supply 2x at 1800 × 2250
- **Aspect ratio:** 4/5
- **Status:** ✅ supplied

**What it should show:** Personal, not product. The owner's own early collection: a well-thumbed binder open on a table, or childhood cards in a shoebox. Warm, slightly imperfect, natural light. This is the image that makes the brand feel like a person.

### About — sourcing band

- **Slot id:** `about-story-sourcing`
- **Size (1x):** 900 × 1125 px — supply 2x at 1800 × 2250
- **Aspect ratio:** 4/5
- **Status:** ✅ supplied

**What it should show:** Sealed cases still on the pallet or in shipping cartons, being opened and checked. Shows where stock comes from.

### About — founder portrait

- **Slot id:** `about-founder-portrait`
- **Size (1x):** 900 × 1125 px — supply 2x at 1800 × 2250
- **Aspect ratio:** 4/5
- **Status:** ✅ supplied

**What it should show:** Half-length portrait of the owner in the workspace, holding or standing beside stock. Direct eye contact, natural light, no studio backdrop. Candid beats corporate.

### About — packing bench

- **Slot id:** `about-workspace`
- **Size (1x):** 1400 × 788 px — supply 2x at 2800 × 1576
- **Aspect ratio:** 16/9
- **Status:** ✅ supplied

**What it should show:** The dispatch bench mid-work: mailers, bubble wrap, a stack of orders labelled and ready. Evidence of a real operation.

---

## Where to buy

3 images.

### Instagram profile screenshot

- **Slot id:** `wtb-instagram-profile`
- **Size (1x):** 1400 × 788 px — supply 2x at 2800 × 1576
- **Aspect ratio:** 16/9
- **Status:** ⬜ needed

**What it should show:** Screenshot of the client's actual Instagram profile (@poke_.boost), cropped to the bio and the top row of posts. Shows buyers what they will land on and that the account is active.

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
- **Status:** ✅ supplied

**What it should show:** A dispatched order as the buyer receives it: card in a sleeve and toploader, taped into a rigid mailer. Proves the packing standard claimed in the copy.

---

## Checklist

- [ ] `global-og-default` — Open Graph default (1200×630)
- [x] `global-logo-wordmark` — PokeBoost logo lockup (1182×918)
- [x] `home-hero-primary` — Hero — headline product shot (1600×900)
- [x] `home-category-displays` — Category tile — Displays (1200×675)
- [x] `home-category-etbs` — Category tile — Elite Trainer Boxes (800×800)
- [x] `home-category-boosters` — Category tile — Booster packs (800×800)
- [x] `home-category-singles` — Category tile — Single cards (800×800)
- [x] `home-category-accessories` — Category tile — Accessories (800×800)
- [x] `home-category-graded` — Category tile — Graded cards (800×1000)
- [ ] `home-wtb-instagram` — Instagram logo lockup (600×200)
- [ ] `home-wtb-ricardo` — Ricardo logo lockup (600×200)
- [x] `home-instagram-1` — Instagram tile 1 (600×600)
- [x] `home-instagram-2` — Instagram tile 2 (600×600)
- [x] `home-instagram-3` — Instagram tile 3 (600×600)
- [x] `home-instagram-4` — Instagram tile 4 (600×600)
- [x] `home-instagram-5` — Instagram tile 5 (600×600)
- [x] `home-instagram-6` — Instagram tile 6 (600×600)
- [x] `home-instagram-7` — Instagram tile 7 (600×600)
- [x] `home-instagram-8` — Instagram tile 8 (600×600)
- [x] `home-instagram-9` — Instagram tile 9 (600×600)
- [x] `category-displays-hero` — Category hero — Displays (1680×720)
- [x] `category-etbs-hero` — Category hero — Elite Trainer Boxes (1680×720)
- [x] `category-boosters-hero` — Category hero — Booster Packs (1680×720)
- [x] `category-accessories-hero` — Category hero — Accessories (1680×720)
- [x] `category-singles-hero` — Category hero — Single Cards (1680×720)
- [x] `category-graded-hero` — Category hero — Graded Cards (1680×720)
- [x] `about-story-origin` — About — origin band (900×1125)
- [x] `about-story-sourcing` — About — sourcing band (900×1125)
- [x] `about-founder-portrait` — About — founder portrait (900×1125)
- [x] `about-workspace` — About — packing bench (1400×788)
- [ ] `wtb-instagram-profile` — Instagram profile screenshot (1400×788)
- [ ] `wtb-ricardo-storefront` — Ricardo storefront screenshot (1400×788)
- [x] `wtb-packed-order` — Packed order (900×1125)
- [ ] `product-p-001-main` — Pokémon Destined Rivals Display Box (SV10) — German — main (900×1200)
- [ ] `product-p-001-alt` — Pokémon Destined Rivals Display Box (SV10) — German — alt (900×1200)
- [ ] `product-p-001-detail` — Pokémon Destined Rivals Display Box (SV10) — German — detail (900×900)
- [ ] `product-p-002-main` — Pokémon Journey Together Display Box (SV09) — English — main (900×1200)
- [ ] `product-p-002-alt` — Pokémon Journey Together Display Box (SV09) — English — alt (900×1200)
- [ ] `product-p-003-main` — Pokémon Surging Sparks Display Box (SV08) — French — main (900×1200)
- [ ] `product-p-003-alt` — Pokémon Surging Sparks Display Box (SV08) — French — alt (900×1200)
- [ ] `product-p-004-main` — Pokémon Mega Brave Display Box (M02) — Japanese — main (900×1200)
- [ ] `product-p-004-alt` — Pokémon Mega Brave Display Box (M02) — Japanese — alt (900×1200)
- [ ] `product-p-004-detail` — Pokémon Mega Brave Display Box (M02) — Japanese — detail (900×900)
- [ ] `product-p-005-main` — Pokémon Stellar Crown Display Box (SV07) — English — main (900×1200)
- [ ] `product-p-006-main` — Pokémon Crown Zenith Display Box (SWSH12.5) — German — main (900×1200)
- [ ] `product-p-006-alt` — Pokémon Crown Zenith Display Box (SWSH12.5) — German — alt (900×1200)
- [ ] `product-p-007-main` — Pokémon Destined Rivals Elite Trainer Box (SV10) — English — main (900×1200)
- [ ] `product-p-007-alt` — Pokémon Destined Rivals Elite Trainer Box (SV10) — English — alt (900×1200)
- [ ] `product-p-008-main` — Pokémon Journey Together Elite Trainer Box (SV09) — German — main (900×1200)
- [ ] `product-p-008-alt` — Pokémon Journey Together Elite Trainer Box (SV09) — German — alt (900×1200)
- [ ] `product-p-009-main` — Pokémon Surging Sparks Elite Trainer Box (SV08) — English — main (900×1200)
- [ ] `product-p-010-main` — Pokémon Terastal Festival Gift Box (SV8a) — Japanese — main (900×1200)
- [ ] `product-p-010-alt` — Pokémon Terastal Festival Gift Box (SV8a) — Japanese — alt (900×1200)
- [ ] `product-p-011-main` — Pokémon Destined Rivals Booster Pack (SV10) — English — main (900×1200)
- [ ] `product-p-012-main` — Pokémon Destined Rivals Booster Bundle, 6 packs (SV10) — German — main (900×1200)
- [ ] `product-p-012-alt` — Pokémon Destined Rivals Booster Bundle, 6 packs (SV10) — German — alt (900×1200)
- [ ] `product-p-013-main` — Pokémon Mega Brave Booster Pack (M02) — Japanese — main (900×1200)
- [ ] `product-p-014-main` — Pokémon Journey Together Booster Bundle, 12 packs (SV09) — English — main (900×1200)
- [ ] `product-p-015-main` — Charizard ex Special Illustration Rare (SV03) — English — main (900×1200)
- [ ] `product-p-015-back` — Charizard ex Special Illustration Rare (SV03) — English — back (900×1200)
- [ ] `product-p-015-detail` — Charizard ex Special Illustration Rare (SV03) — English — detail (900×900)
- [ ] `product-p-016-main` — Pikachu ex Alternate Art (SV08) — Japanese — main (900×1200)
- [ ] `product-p-016-back` — Pikachu ex Alternate Art (SV08) — Japanese — back (900×1200)
- [ ] `product-p-017-main` — Umbreon VMAX Alternate Art (SWSH07) — German — main (900×1200)
- [ ] `product-p-017-back` — Umbreon VMAX Alternate Art (SWSH07) — German — back (900×1200)
- [ ] `product-p-017-detail` — Umbreon VMAX Alternate Art (SWSH07) — German — detail (900×900)
- [ ] `product-p-018-main` — Gardevoir ex Special Illustration Rare (SV04) — French — main (900×1200)
- [ ] `product-p-018-back` — Gardevoir ex Special Illustration Rare (SV04) — French — back (900×1200)
- [ ] `product-p-019-main` — Mew ex Full Art (SV03.5) — Italian — main (900×1200)
- [ ] `product-p-020-main` — Iron Valiant ex Full Art (SV05) — Spanish — main (900×1200)
- [ ] `product-p-020-back` — Iron Valiant ex Full Art (SV05) — Spanish — back (900×1200)
- [ ] `product-p-021-main` — Charizard ex Special Illustration Rare (SV03) — PSA 10 — main (900×1200)
- [ ] `product-p-021-back` — Charizard ex Special Illustration Rare (SV03) — PSA 10 — back (900×1200)
- [ ] `product-p-021-label` — Charizard ex Special Illustration Rare (SV03) — PSA 10 — label (900×900)
- [ ] `product-p-022-main` — Umbreon VMAX Alternate Art (SWSH07) — BGS 9.5 — main (900×1200)
- [ ] `product-p-022-back` — Umbreon VMAX Alternate Art (SWSH07) — BGS 9.5 — back (900×1200)
- [ ] `product-p-022-label` — Umbreon VMAX Alternate Art (SWSH07) — BGS 9.5 — label (900×900)
- [ ] `product-p-023-main` — Pikachu ex Alternate Art (SV08) — CGC 10 — main (900×1200)
- [ ] `product-p-023-back` — Pikachu ex Alternate Art (SV08) — CGC 10 — back (900×1200)
- [ ] `product-p-023-label` — Pikachu ex Alternate Art (SV08) — CGC 10 — label (900×900)
- [ ] `product-p-024-main` — Gardevoir ex Special Illustration Rare (SV04) — ACE 10 — main (900×1200)
- [ ] `product-p-024-back` — Gardevoir ex Special Illustration Rare (SV04) — ACE 10 — back (900×1200)
- [ ] `product-p-024-label` — Gardevoir ex Special Illustration Rare (SV04) — ACE 10 — label (900×900)
- [ ] `product-p-025-main` — Mew ex Full Art (SV03.5) — PSA 9 — main (900×1200)
- [ ] `product-p-025-label` — Mew ex Full Art (SV03.5) — PSA 9 — label (900×900)
- [ ] `product-p-026-main` — Standard Card Sleeves, 100 pack — Matte Black — main (900×1200)
- [ ] `product-p-027-main` — Acrylic Display Case — Booster Box — main (900×1200)
- [ ] `product-p-027-alt` — Acrylic Display Case — Booster Box — alt (900×1200)
- [ ] `product-p-028-main` — Semi-Rigid Card Holders, 50 pack — main (900×1200)
