import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { formatPrice } from '@/lib/format';
import { savingsPercent } from '@/lib/catalogue';
import { PATHS } from '@/routes/paths';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Badge } from '@/components/ui/Badge';
import { Pill, type PillTone } from '@/components/ui/Pill';
import { slot } from '@/data/imageManifest';
import type { Product, Availability } from '@/data/products';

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

export const AVAILABILITY_TONE: Record<Availability, PillTone> = {
  'in-stock': 'ok',
  'low-stock': 'warn',
  'pre-order': 'info',
  restocking: 'info',
  'sold-out': 'mute',
};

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
        'rounded-slab border border-edge bg-slab',
        'transition-[border-color,box-shadow,transform] duration-base ease-out-soft',
        'hover:-translate-y-0.5 hover:border-edge-strong hover:shadow-lift',
        'focus-within:border-edge-strong focus-within:shadow-lift',
        variant === 'rail' && 'w-[16rem] shrink-0 snap-start sm:w-[17.5rem]',
        isSpotlight && 'border-edge-strong',
        className,
      )}
    >
      {/* ---- Label bar: the slab header ---- */}
      <div
        className={cn(
          'flex items-center justify-between gap-2 rounded-t-slab border-b border-edge bg-slab-sunk px-3',
          isSpotlight ? 'h-9' : 'h-8',
          // Reduced-motion fallback for the sheen: a static holo rule.
          'holo-static-edge',
        )}
      >
        <span className="truncate font-mono text-mono-s uppercase text-mute">
          {product.setCode ?? t(`categories.${product.category}`)}
          {product.language && (
            <>
              <span aria-hidden="true" className="mx-1.5 text-faint">
                ·
              </span>
              {product.language}
            </>
          )}
        </span>

        {product.grading && (
          <span className="shrink-0 font-mono text-mono-s uppercase text-accent">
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
        <div className="pointer-events-none absolute left-2 top-2 z-3 flex flex-col items-start gap-1">
          {savings !== null && <Badge tone="hot">−{savings}%</Badge>}
          {product.isNew && !savings && <Badge tone="accent">{t('common.new')}</Badge>}
        </div>
      </div>

      {/* ---- Body ---- */}
      <div className={cn('flex flex-1 flex-col gap-2 p-3', isSpotlight && 'p-4')}>
        <h3 className={cn('text-title text-bone', isSpotlight ? 'line-clamp-3' : 'line-clamp-2')}>
          {/*
            Stretched link: the whole card is the hit target, but only the
            product name is in the accessibility tree as a link, so screen
            reader users get one meaningful link per card rather than three.
          */}
          <Link
            to={PATHS.product(product.slug)}
            className="after:absolute after:inset-0 after:content-[''] focus-ring-slab"
          >
            {product.name}
          </Link>
        </h3>

        {isSpotlight && product.grading?.certNumber && (
          <p className="font-mono text-mono-s uppercase text-mute">
            Cert {product.grading.certNumber}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1.5 pt-1">
          <p className="flex items-baseline gap-2">
            <span className="font-mono text-price text-bone">{formatPrice(product.priceCHF)}</span>
            {product.comparePriceCHF && (
              <span className="font-mono text-mono-m text-faint line-through">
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
        'rounded-slab border border-edge bg-slab',
        variant === 'rail' && 'w-[16rem] shrink-0 sm:w-[17.5rem]',
      )}
    >
      <div className="h-8 rounded-t-slab border-b border-edge bg-slab-sunk" />
      <div className="aspect-3/4 animate-pulse bg-slab-raised" />
      <div className="flex flex-col gap-2 p-3">
        <div className="h-4 w-4/5 animate-pulse rounded-xs bg-slab-raised" />
        <div className="h-4 w-3/5 animate-pulse rounded-xs bg-slab-raised" />
        <div className="mt-1 h-5 w-1/2 animate-pulse rounded-xs bg-slab-raised" />
      </div>
    </div>
  );
}
