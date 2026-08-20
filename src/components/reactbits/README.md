# React Bits components

Vendored from https://reactbits.dev (MIT). Installed as source rather than as a
package so we own the code — per the brief, these are restyled to the PokéBoost
token system and never ship their default palettes.

Original install command for each:

    npx shadcn@latest add https://reactbits.dev/r/<Name>-TS-TW

## What is here, and why

| File | Used for | Runtime dep |
|---|---|---|
| `BlurText.tsx` | Hero headline | `motion` |
| `Aurora.tsx` | Hero background — lazy, desktop only | `ogl` (WebGL) |
| `ScrollVelocity.tsx` | Trust strip marquee | `motion` |
| `SpotlightCard.tsx` | Category tiles | none |
| `ClickSpark.tsx` | Primary CTA click feedback | none |

## Substitutions made against the brief's suggested mapping

The brief listed these as "a starting point, not a spec", and asked to be told
what changed and why. Two swaps, both for the same reason — **GSAP**.

**`SplitText` → `BlurText`.** Same category (Text Animations), same job
(headline animates in per word). SplitText pulls `gsap` + `@gsap/react`, roughly
72 KB gzipped, for one headline. BlurText uses `motion`, which the site already
ships. Saves ~72 KB against a 200 KB budget.

**`AnimatedContent` → our own `Reveal`.** AnimatedContent is also GSAP. A
scroll-triggered fade-and-rise is six lines of `motion`, so
`src/components/ui/Reveal.tsx` does it with zero additional bytes. Every
non-GSAP alternative in the Animations category (`FadeContent`, `ScrollReveal`,
`BounceCards`) is likewise GSAP-backed.

Two further components were fetched and then dropped:

- **`AnimatedList`** (suggested for reviews) types its `items` prop as
  `string[]`. Testimonials need an author, a star rating and a source, so using
  it would mean flattening a review to a single string and losing the
  attribution. Reviews use a staggered `Reveal` masonry instead.
- **`Stack`** (candidate for the graded spotlight) is a drag-to-shuffle image
  stack. Graded slabs need their label metadata readable and their links
  keyboard-reachable, which a drag stack is not.

`Masonry`, `CardSwap` and `ChromaGrid` were all checked as alternatives and are
also GSAP-backed. `ScrollStack` pulls `lenis`.

## Rules for editing these

1. Never restore a default colour. Pass tokens from the wrappers in `index.tsx`.
2. Every one of them is re-exported through `index.tsx` with a reduced-motion
   guard. Import from there, never from the raw file.
3. `Aurora` is WebGL. It must stay behind `React.lazy` and a desktop media
   query — see `src/components/home/HeroBackground.tsx`.
