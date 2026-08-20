import { cn } from '@/lib/cn';
import { getImageSlot } from '@/data/imageManifest';

/**
 * Logo — wordmark placeholder today, one file swap later.
 *
 * When the client supplies a real wordmark, set `src` on the
 * `global-logo-wordmark` entry in src/data/imageManifest.ts and this component
 * renders that asset instead. No call sites change.
 *
 * The placeholder mark is deliberately PokeBoost's own: an abstract slab
 * silhouette (label bar over a window) echoing the site's signature container.
 * It contains no Pokemon logos, characters, or trade dress.
 */

export interface LogoProps {
  /** Wordmark + mark, or mark alone (used in tight spots like the mobile bar). */
  variant?: 'full' | 'mark';
  className?: string;
  /** Rendered as the accessible name. */
  title?: string;
}

export function Logo({ variant = 'full', className, title = 'PokéBoost' }: LogoProps) {
  const asset = getImageSlot('global-logo-wordmark');

  if (asset?.src && variant === 'full') {
    return (
      <img
        src={asset.src}
        srcSet={asset.src2x ? `${asset.src} 1x, ${asset.src2x} 2x` : undefined}
        alt={title}
        width={asset.width}
        height={asset.height}
        decoding="async"
        className={cn('h-8 w-auto', className)}
        data-image-slot={asset.id}
      />
    );
  }

  return (
    <span
      className={cn('text-bone inline-flex items-center gap-2.5', className)}
      data-image-slot="global-logo-wordmark"
    >
      <LogoMark className="h-7 w-7 shrink-0" />
      {variant === 'full' ? (
        <span className="font-display text-[1.375rem] leading-none font-semibold tracking-[-0.03em]">
          Poké<span className="text-accent">Boost</span>
        </span>
      ) : (
        // Only the mark-only variant needs an accessible name; adding one to
        // the full variant makes screen readers say "PokéBoost PokéBoost".
        <span className="sr-only">{title}</span>
      )}
    </span>
  );
}

/** The mark alone. Abstract slab: label bar, window, holo edge. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" focusable="false" className={className}>
      {/* slab body */}
      <rect
        x="4.5"
        y="1.5"
        width="19"
        height="25"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.75"
        opacity="0.9"
      />
      {/* label bar */}
      <rect x="7.5" y="5" width="13" height="3" rx="1" fill="var(--color-accent)" />
      {/* window */}
      <rect
        x="7.5"
        y="11"
        width="13"
        height="12"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.5"
      />
      {/* holo sheen — the one flash of the signature gradient in the mark */}
      <path
        d="M9 22 L18 12"
        stroke="var(--color-holo-a)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}
