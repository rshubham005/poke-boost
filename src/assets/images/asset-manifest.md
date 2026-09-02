# PokéBoost non-product image set

Audited URL: `http://localhost:5173/`

Audit scope: the home page, six shop-category pages, Where to buy, About, Contact, FAQ, four legal pages, and all 28 product-detail routes reachable from the catalogue.

## Result

- 27 generated PNG assets, each resized and verified at the website box's declared pixel dimensions.
- 28 product-specific image families were deliberately excluded.
- 4 boxes require authentic client-provided assets and were not synthetically fabricated.
- Naming convention: `<website-stem>-<width>x<height>.png`.
- Generation mode: built-in image generation, followed by lossless PNG resizing with a centered aspect-preserving crop.

## Third-party brand marks (not generated)

Two files here are brand marks rather than generated artwork, so they are
exempt from the "no logos, no trade dress" rule the generated set follows.
Both are used only to label a link to our own presence on that platform,
which is what each owner permits, and neither is recoloured or distorted.

| File | Source | Note |
| --- | --- | --- |
| `home-wtb-ricardo-512x512.png` | Supplied by the client | Ricardo's mark, white R on their orange. |
| `home-wtb-instagram-512x512.png` | Instagram's published gradient glyph, downscaled to 512 | Replace with the file from Meta's brand kit if their exact distribution asset is ever required. |

## Generated files

### Home hero and category tiles

| File | Website box | Prompt subject |
| --- | --- | --- |
| `home-hero-primary-1600x900.png` | Hero — headline product shot | Generic sealed trading-card display boxes and a blank graded slab on a dark bench; objects on the right, dark copy space on the left |
| `home-category-displays-1200x675.png` | Category tile — Displays | Three shrink-wrapped generic display boxes in a strong landscape silhouette |
| `home-category-etbs-800x800.png` | Category tile — Elite Trainer Boxes | Open trainer-style collector box with blank sleeves, dice and dividers |
| `home-category-boosters-800x800.png` | Category tile — Booster packs | Fan of unbranded metallic foil packs |
| `home-category-singles-800x800.png` | Category tile — Single cards | Abstract cards in sleeves, rigid toploaders and magnetic holders |
| `home-category-graded-800x1000.png` | Category tile — Graded cards | Three complete graded slabs with blank headers and abstract artwork |
| `home-category-accessories-800x800.png` | Category tile — Accessories | Sleeves, toploaders, magnetic holder, acrylic display cube and playmat |

### Shop category heroes

| File | Website box | Prompt subject |
| --- | --- | --- |
| `category-displays-hero-1680x720.png` | Category hero — Displays | Shrink-wrapped generic display boxes on the right with a dark left-side text field |
| `category-etbs-hero-1680x720.png` | Category hero — Elite Trainer Boxes | Premium trainer-style boxes, one open to show blank contents |
| `category-boosters-hero-1680x720.png` | Category hero — Booster Packs | Unbranded metallic foil packs in a controlled fan |
| `category-singles-hero-1680x720.png` | Category hero — Single Cards | Raw abstract cards in clear sleeves and toploaders |
| `category-graded-hero-1680x720.png` | Category hero — Graded Cards | Complete clear slabs with blank certification headers |
| `category-accessories-hero-1680x720.png` | Category hero — Accessories | Sleeves, clear holders, acrylic display case and rolled playmat |

### Instagram / From the bench

| File | Website box | Prompt subject |
| --- | --- | --- |
| `home-instagram-1-600x600.png` | Instagram tile 1 | Fresh stock carton being opened and checked |
| `home-instagram-2-600x600.png` | Instagram tile 2 | Hands opening a generic foil pack over a playmat |
| `home-instagram-3-600x600.png` | Instagram tile 3 | Card order being protected and taped into a rigid mailer |
| `home-instagram-4-600x600.png` | Instagram tile 4 | Gloved loupe inspection of a raw card |
| `home-instagram-5-600x600.png` | Instagram tile 5 | Blank graded slab checked against a blurred certificate database |
| `home-instagram-6-600x600.png` | Instagram tile 6 | Compact collector-workspace stock shelving |
| `home-instagram-7-600x600.png` | Instagram tile 7 | Finished outgoing parcels with unreadable labels |
| `home-instagram-8-600x600.png` | Instagram tile 8 | Well-used childhood collection binder and shoebox |
| `home-instagram-9-600x600.png` | Instagram tile 9 | Over-the-shoulder late-night card sorting at the bench |

### About and Where to buy

| File | Website box | Prompt subject |
| --- | --- | --- |
| `about-story-origin-900x1125.png` | About — origin band | Well-thumbed binder and scuffed shoebox in warm natural light |
| `about-story-sourcing-900x1125.png` | About — sourcing band | Stock cartons on a pallet being opened and checked |
| `about-founder-portrait-900x1125.png` | About — founder portrait | Fictional stand-in collector in the workspace; replace with the real owner before public launch |
| `about-workspace-1400x788.png` | About — packing bench | Dispatch bench with mailers, protection, tape and completed orders |
| `wtb-packed-order-900x1125.png` | Packed order | Sleeved card in a rigid toploader secured inside a rigid mailer |

## Shared generation direction

```text
Use case: photorealistic-natural
Asset type: PokéBoost website editorial/category/social image
Style: candid boutique collector-shop photography, real paperboard, foil, acrylic and fabric textures
Color and light: near-black charcoal surfaces, restrained violet shadows, warm amber key light
Brand safety: generic unbranded trading-card objects only; no logos; no trademarks; no Pokémon characters; no recognizable card art; no legible private data; no watermark
Composition: match the website's declared aspect ratio; retain dark copy space on the left for hero backgrounds; use clear silhouettes for small tiles
```

Each row's “Prompt subject” was appended to that shared direction with the box-specific aspect ratio and framing described by the live website.

## Authentic assets still required

These boxes explicitly request the client's real assets. Synthetic replacements would be inaccurate or misleading:

| Required filename | Dimensions | Reason |
| --- | ---: | --- |
| `home-wtb-cardmarket-600x200.svg` | 600×200 | Official Cardmarket logo lockup; site brief says client-supplied and SVG preferred |
| `home-wtb-ricardo-600x200.svg` | 600×200 | Official Ricardo logo lockup; site brief says client-supplied and SVG preferred |
| `wtb-cardmarket-storefront-1400x788.png` | 1400×788 | Must show the client's real storefront listings and seller rating |
| `wtb-ricardo-storefront-1400x788.png` | 1400×788 | Must show the client's real storefront listings and seller rating |

## Publishing notes

- Replace the synthetic founder stand-in with a real owner portrait before launch.
- Use the official marketplace logos and real seller-page screenshots for the four source-required boxes.
- The generated card faces, labels and packages are intentionally abstract and unbranded; they are not product images.
