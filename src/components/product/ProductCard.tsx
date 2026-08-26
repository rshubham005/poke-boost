import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { localiseProductName } from '@/lib/copy';
import { formatPrice } from '@/lib/format';
import { savingsPercent } from '@/lib/catalogue';
import { PATHS } from '@/routes/paths';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Badge } from '@/components/ui/Badge';
import { Pill } from '@/components/ui/Pill';
import { AVAILABILITY_TONE } from '@/lib/availability';
import { slot } from '@/data/imageManifest';
import type { Product } from '@/data/products';

/**
 * ProductCard — THE SLAB. The site's signature element.
 *
 * Anatomy mirrors an acrylic grading slab, because that is the one container
 * this category already has:
 *
 *   ┌──────────────────────────────┐
 *   │ SV10 · DE          PSA 10 ⬦ │  ← label bar: mono metadata, always visible
 *   ├──────────────────────────────┤
 *   │        card image            │  ← holo sheen sweeps here on hover
 *   ├──────────────────────────────┤
 *   │ Product name                 │
 *   │ CHF 289.00  CHF 329.00  ⬦IN │
 *   └──────────────────────────────┘
 *
 * The label bar is not decoration: it forces set code, language and grade into
 * a fixed mono slot so a grid can be scanned by set code alone. Both reference
 * sites bury that data inside the product title string instead.
 *
 * The sheen is CSS-only (transform + masked gradient, compositor-only) and is
 * defined once in src/styles/utilities.css. Under prefers-reduced-motion it
 * becomes a static holo edge — the signature survives, the movement does not.
 */

export interface ProductCardProps {
  product: Product;
  /** `rail` is the fixed-width variant used inside horizontal scrollers. */
  variant?: 'grid' | 'rail' | 'spotlight';
  /** Above-the-fold cards load their image eagerly. */
  priority?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  variant = 'grid',
  priority = false,
  className,
}: ProductCardProps) {
  const { t } = useTranslation();
  const savings = savingsPercent(product);
  const isSpotlight = variant === 'spotlight';
  const soldOut = product.availability === 'sold-out';

  const imageSpec = slot(product.imageSlots[0]);

  return (
    <article
      className={cn(
        'group relative flex flex-col',
        'rounded-slab border-edge bg-slab border',
        'duration-base ease-out-soft transition-[border-color,box-shadow,transform]',
        'hover:border-edge-strong hover:shadow-lift hover:-translate-y-0.5',
        'focus-within:border-edge-strong focus-within:shadow-lift',
        variant === 'rail' && 'w-[16rem] shrink-0 snap-start sm:w-[17.5rem]',
        isSpotlight && 'border-edge-strong',
        className,
      )}
    >
      {/* ---- Label bar: the slab header ---- */}
      <div
        className={cn(
          'rounded-t-slab border-edge bg-slab-sunk flex items-center justify-between gap-2 border-b px-3',
          isSpotlight ? 'h-9' : 'h-8',
          // Reduced-motion fallback for the sheen: a static holo rule.
          'holo-static-edge',
        )}
      >
        <span className="text-mono-s text-mute truncate font-mono uppercase">
          {product.setCode ?? t(`categories.${product.category}`)}
          {product.language && (
            <>
              <span aria-hidden="true" className="text-faint mx-1.5">
                ·
              </span>
              {product.language}
            </>
          )}
        </span>

        {product.grading && (
          <span className="text-mono-s text-accent shrink-0 font-mono uppercase">
            {product.grading.company} {product.grading.grade}
          </span>
        )}
      </div>

      {/* ---- Image with the holo sheen ---- */}
      <div className={cn('holo-sheen relative', soldOut && 'opacity-60')}>
        <ImageSlot
          {...imageSpec}
          priority={priority}
          sizes={
            variant === 'rail'
              ? '(max-width: 640px) 70vw, 280px'
              : '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px'
          }
          className="border-0"
        />

        {/* Corner badges. Ordered so only one ever dominates. */}
        <div className="pointer-events-none absolute top-2 left-2 z-3 flex flex-col items-start gap-1">
          {savings !== null && <Badge tone="hot">−{savings}%</Badge>}
          {product.isNew && !savings && <Badge tone="accent">{t('common.new')}</Badge>}
        </div>
      </div>

      {/* ---- Body ---- */}
      <div className={cn('flex flex-1 flex-col gap-2 p-3', isSpotlight && 'p-4')}>
        {/* Geist, not the display face — see the text-title note in base.css. */}
        <h3
          className={cn(
            'text-title text-bone font-sans',
            isSpotlight ? 'line-clamp-3' : 'line-clamp-2',
          )}
        >
          {/*
            Stretched link: the whole card is the hit target, but only the
            product name is in the accessibility tree as a link, so screen
            reader users get one meaningful link per card rather than three.
          */}
          <Link
            to={PATHS.product(product.slug)}
            className="focus-ring-slab after:absolute after:inset-0 after:content-['']"
          >
            {localiseProductName(t, product)}
          </Link>
        </h3>

        {isSpotlight && product.grading?.certNumber && (
          <p className="text-mono-s text-mute font-mono uppercase">
            Cert {product.grading.certNumber}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1.5 pt-1">
          <p className="flex items-baseline gap-2">
            <span className="text-price-s text-bone font-mono">
              {formatPrice(product.priceCHF)}
            </span>
            {product.comparePriceCHF && (
              <span className="text-mono-s text-faint font-mono line-through">
                {formatPrice(product.comparePriceCHF)}
              </span>
            )}
          </p>

          <Pill tone={AVAILABILITY_TONE[product.availability]}>
            {t(`availability.${product.availability}`)}
          </Pill>
        </div>
      </div>
    </article>
  );
}

/** Loading placeholder matching the card's exact geometry, so filters don't shift layout. */
export function ProductCardSkeleton({ variant = 'grid' }: { variant?: 'grid' | 'rail' }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'rounded-slab border-edge bg-slab border',
        variant === 'rail' && 'w-[16rem] shrink-0 sm:w-[17.5rem]',
      )}
    >
      <div className="rounded-t-slab border-edge bg-slab-sunk h-8 border-b" />
      <div className="bg-slab-raised aspect-3/4 animate-pulse" />
      <div className="flex flex-col gap-2 p-3">
        <div className="bg-slab-raised h-4 w-4/5 animate-pulse rounded-xs" />
        <div className="bg-slab-raised h-4 w-3/5 animate-pulse rounded-xs" />
        <div className="bg-slab-raised mt-1 h-5 w-1/2 animate-pulse rounded-xs" />
      </div>
    </div>
  );
}
