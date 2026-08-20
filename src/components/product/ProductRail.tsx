import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { Icon } from '@/components/ui/Icon';
import { ProductCard } from './ProductCard';
import type { Product } from '@/data/products';

/**
 * Horizontal product rail.
 *
 * Native scroll-snap, so touch swipe is the browser's own and costs nothing.
 * Desktop gets arrow buttons, which are hidden from assistive tech: the rail is
 * a real scroll container, so keyboard and screen-reader users reach every card
 * by tabbing, and duplicate arrow controls would only add noise.
 *
 * The arrows disable at each end rather than wrapping — a rail that silently
 * jumps back to the start is disorienting.
 */

export interface ProductRailProps {
  products: Product[];
  /** Accessible name for the scroll region. */
  label: string;
  className?: string;
}

export function ProductRail({ products, label, className }: ProductRailProps) {
  const { t } = useTranslation();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const node = scrollerRef.current;
    if (!node) return;
    setAtStart(node.scrollLeft <= 4);
    setAtEnd(node.scrollLeft + node.clientWidth >= node.scrollWidth - 4);
  }, []);

  useEffect(() => {
    sync();
    const node = scrollerRef.current;
    if (!node) return;
    node.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      node.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [sync]);

  function scrollBy(direction: 1 | -1) {
    const node = scrollerRef.current;
    if (!node) return;
    // Roughly one card plus its gap.
    node.scrollBy({ left: direction * (node.clientWidth * 0.6), behavior: 'smooth' });
  }

  if (products.length === 0) return null;

  return (
    <div className={cn('relative', className)}>
      {/* Arrows — decorative duplicates of scrolling, so hidden from AT. */}
      <div aria-hidden="true" className="absolute -top-14 right-0 hidden gap-2 md:flex">
        {([-1, 1] as const).map((direction) => {
          const disabled = direction === -1 ? atStart : atEnd;
          return (
            <button
              key={direction}
              type="button"
              tabIndex={-1}
              onClick={() => scrollBy(direction)}
              disabled={disabled}
              className={cn(
                'duration-quick grid h-9 w-9 place-items-center rounded-sm border transition-colors',
                disabled
                  ? 'border-edge text-faint'
                  : 'border-edge-strong text-bone hover:border-accent hover:text-accent',
              )}
            >
              <Icon
                name={direction === -1 ? 'chevron-left' : 'chevron-right'}
                className="h-4 w-4"
              />
              <span className="sr-only">
                {direction === -1 ? t('actions.scrollLeft') : t('actions.scrollRight')}
              </span>
            </button>
          );
        })}
      </div>

      {/*
        The scroll region is this wrapper, not the <ul>.

        Putting role="group" on the list itself replaces its implicit
        role="list", which orphans every child <li> — axe reports "list items
        are not contained within a list" and screen readers lose the item
        count. So the wrapper carries the role, the accessible name and the
        focusability, and the list stays a list.
      */}
      <div
        ref={scrollerRef}
        /*
         * A scrollable region must be keyboard focusable, or a keyboard-only
         * user cannot scroll it (WCAG 2.1.1). The lint rule flags tabIndex on
         * non-interactive elements and has no way to know this one scrolls.
         */
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        role="group"
        aria-label={label}
        className={cn(
          'scrollbar-none overflow-x-auto pb-1',
          // Full-bleed on mobile: the rail should run to the screen edge.
          '-mx-gutter px-gutter md:mx-0 md:px-0',
        )}
      >
        <ul className="flex snap-x snap-mandatory gap-3 sm:gap-4">
          {products.map((product) => (
            <li key={product.id} className="flex">
              <ProductCard product={product} variant="rail" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
