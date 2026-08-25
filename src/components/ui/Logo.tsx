import { cn } from '@/lib/cn';
import { getImageSlot } from '@/data/imageManifest';

/**
 * Logo — renders the client's supplied brand lockup.
 *
 * The asset sits on the `global-logo-wordmark` slot in
 * src/data/imageManifest.ts and is produced by `pnpm assets:import`, which
 * flood-fills away the white background the original arrived on (the chrome is
 * #0B0D12, so a white box would be glaring) and emits a small responsive set.
 *
 * The lockup already contains the words "POKE BOOST", so no text wordmark is
 * drawn beside it — that would print the brand name twice, once as pixels and
 * once as text. The image carries the accessible name via `alt`.
 *
 * With no `src` on the slot, this falls back to the drawn mark below, which is
 * PokeBoost's own abstract slab and carries no third-party trade dress.
 */

export interface LogoProps {
  /**
   * `full` is the header/footer size; `mark` is the compact size for tight
   * spots. Both render the same lockup — the client supplied one asset, not a
   * separate icon.
   */
  variant?: 'full' | 'mark';
  className?: string;
  /** Rendered as the accessible name. */
  title?: string;
}

export function Logo({ variant = 'full', className, title = 'PokéBoost' }: LogoProps) {
  const asset = getImageSlot('global-logo-wordmark');

  if (asset?.src) {
    const widths = asset.widths ?? [];
    const largest = widths.length ? widths[widths.length - 1] : undefined;

    return (
      <img
        src={asset.src}
        srcSet={
          widths.length
            ? widths.map((w) => `/images/logo${w === largest ? '' : `-${w}`}.webp ${w}w`).join(', ')
            : undefined
        }
        // The lockup is ~1.29:1, so height drives layout and width follows.
        // These are the rendered CSS widths, not the intrinsic ones.
        sizes={variant === 'full' ? '78px' : '58px'}
        alt={title}
        width={asset.width}
        height={asset.height}
        // In the header on every route, above the fold.
        loading="eager"
        fetchPriority="high"
        decoding="async"
        /*
         * A stacked lockup (ball over two lines of text) needs height to stay
         * legible — a horizontal wordmark would not.
         *
         * This was h-13 (52px) in a 64px mobile bar: six pixels of clearance
         * either side, and the two lines of text small enough that the client
         * read the result as a bad crop rather than as a small logo. The bar
         * grew to 72/80px in SiteHeader and the lockup with it.
         *
         * This is mitigation, not a fix. No stacked lockup is really legible at
         * header height; the actual answer is a horizontal variant of the mark
         * from the client, which is requested in CLIENT-CONTENT-NEEDED.md.
         */
        className={cn('w-auto', variant === 'full' ? 'h-14 md:h-15' : 'h-11', className)}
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

/**
 * Fallback mark, used only when the logo slot has no asset.
 * Abstract slab: label bar, window, holo edge. PokeBoost's own.
 */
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
