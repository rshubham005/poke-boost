import { cn } from '@/lib/cn';
import type { ImageRatio } from '@/data/imageManifest';

/**
 * ImageSlot — every image position on the site renders through this.
 *
 * Without `src` it draws a labelled placeholder box carrying the slot id, the
 * human label, the target pixel dimensions and the aspect ratio. With `src` it
 * renders a real <img> with explicit width/height (no CLS), lazy loading below
 * the fold, and a 1x/2x srcSet.
 *
 * Swapping a placeholder for a real asset is a one-line change in
 * src/data/imageManifest.ts — no component edits.
 *
 * Prefer the manifest spread over hand-written props:
 *   <ImageSlot {...slot('home-hero-primary')} />
 */
export interface ImageSlotProps {
  /** Unique kebab-case id; emitted as data-image-slot. */
  id: string;
  /** Aspect ratio, e.g. "16/9" | "4/5" | "1/1" | "3/4". */
  ratio: ImageRatio | string;
  /** Human label shown inside the placeholder box. */
  label: string;
  /** What the photo should show. Used as alt text when `alt` is absent. */
  intent?: string;
  /** Real asset path. When present, renders an <img> instead of the box. */
  src?: string;
  /** Optional 2x asset for the srcSet. Falls back to `src`. */
  src2x?: string;
  /** Explicit alt text. Falls back to `intent`, then `label`. */
  alt?: string;
  /** Target intrinsic width in px — set on the <img> to reserve layout space. */
  width?: number;
  /** Target intrinsic height in px. */
  height?: number;
  /** Eager-load with high fetch priority. Above-the-fold only. */
  priority?: boolean;
  /** `sizes` attribute for responsive selection. */
  sizes?: string;
  /** Extra classes on the wrapper. Use for rounding, borders, spans. */
  className?: string;
  /** Extra classes on the <img> / placeholder inner surface. */
  imageClassName?: string;
  /** Decorative images are hidden from assistive tech. */
  decorative?: boolean;
  /**
   * Fill the positioned parent instead of holding its own aspect ratio.
   * Used by grid tiles whose height comes from the grid track, not the image.
   */
  fill?: boolean;
}

export function ImageSlot({
  id,
  ratio,
  label,
  intent,
  src,
  src2x,
  alt,
  width,
  height,
  priority = false,
  sizes,
  className,
  imageClassName,
  decorative = false,
  fill = false,
}: ImageSlotProps) {
  // Alt text falls back through the manifest so placeholders are never unlabelled.
  const altText = decorative ? '' : (alt ?? intent ?? label);

  if (src) {
    return (
      <div
        data-image-slot={id}
        className={cn('bg-slab overflow-hidden', fill ? 'absolute inset-0' : 'relative', className)}
        style={fill ? undefined : { aspectRatio: ratio }}
      >
        <img
          src={src}
          srcSet={src2x ? `${src} 1x, ${src2x} 2x` : undefined}
          sizes={sizes}
          alt={altText}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          // fetchPriority is React 19 camelCase; React 18 needs fetchpriority.
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          aria-hidden={decorative || undefined}
          className={cn('h-full w-full object-cover', imageClassName)}
        />
      </div>
    );
  }

  /*
   * The placeholder is deliberately flat — a fill, a dashed border and three
   * lines of mono. An earlier version layered two gradients under a radial
   * mask-image to suggest a grid; masks and multi-stop gradients are among
   * the more expensive things a compositor can be asked to do, and with 89
   * slots across the site it showed up as real rendering time on the
   * homepage. Scaffolding should not cost more than the thing it stands in
   * for, and all of this disappears the moment real photography lands.
   */
  return (
    <div
      data-image-slot={id}
      role={decorative ? 'presentation' : 'img'}
      aria-label={decorative ? undefined : altText}
      aria-hidden={decorative || undefined}
      className={cn(
        'isolate overflow-hidden',
        fill ? 'absolute inset-0' : 'relative',
        'border-edge bg-slab border border-dashed',
        className,
      )}
      style={fill ? undefined : { aspectRatio: ratio }}
    >
      <div
        className={cn(
          'absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-3 text-center',
          imageClassName,
        )}
      >
        <span className="text-mono-s text-mute font-mono uppercase">{label}</span>
        <span className="text-mono-s text-faint font-mono">
          {width && height ? `${width}×${height}` : 'size TBC'} · {ratio}
        </span>
        {/* No opacity modifier here: text-faint/80 computed to #677087 and
            measured 3.6:1, below AA. The token already is the quietest
            readable step — dimming it further just breaks it. */}
        <span className="text-mono-s text-faint font-mono break-all">{id}</span>
      </div>
    </div>
  );
}
