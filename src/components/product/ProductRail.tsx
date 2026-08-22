import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { prefersReducedMotion } from '@/lib/motion';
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
  /** Timestamp of the last hover-triggered scroll; see revealOnHover. */
  const lastRevealRef = useRef(0);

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

  /**
   * Bring a partially-clipped card fully into view when the pointer lands on
   * it, sliding the rail rather than the card.
   *
   * A rail always cuts one card off at the edge — that overflow is what tells
   * you there is more to scroll. But hovering a card you can only half see is
   * an odd state: the sheen runs, the price is cut off. So on hover the rail
   * slides just far enough to show the whole card, and stops.
   *
   * Deliberately narrow:
   *  - pointer only, via onPointerEnter with a `fine` pointer check, so a
   *    touch scroll does not fight the user for control of the rail
   *  - only when the card is actually clipped; a fully visible card does
   *    nothing, so moving the mouse across the rail does not make it crawl
   *  - `behavior: 'smooth'` unless prefers-reduced-motion, where it jumps
   */
  function revealOnHover(event: React.PointerEvent<HTMLLIElement>) {
    const node = scrollerRef.current;
    if (!node) return;
    if (event.pointerType !== 'mouse') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const card = event.currentTarget;
    const railBox = node.getBoundingClientRect();
    const cardBox = card.getBoundingClientRect();

    /*
     * Trigger on genuine clipping only, then add the breathing room — not the
     * other way round. Folding the margin into the test made a fully visible
     * card sitting within 16px of the edge count as clipped, so sweeping the
     * pointer along the rail nudged it repeatedly.
     */
    const clippedRight = cardBox.right - railBox.right;
    const clippedLeft = railBox.left - cardBox.left;
    const margin = 16;

    let delta = 0;
    if (clippedRight > 1) delta = clippedRight + margin;
    else if (clippedLeft > 1) delta = -(clippedLeft + margin);
    if (delta === 0) return;

    /*
     * Cards slide under a stationary pointer while the rail animates, firing
     * more pointerenter events and chaining the scroll onwards. Ignore enters
     * for the length of the animation so one hover moves the rail once.
     */
    const now = performance.now();
    if (now - lastRevealRef.current < 400) return;
    lastRevealRef.current = now;

    node.scrollBy({
      left: delta,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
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
            <li
              key={product.id}
              onPointerEnter={revealOnHover}
              /*
               * shrink-0 is load-bearing. The <li> is the flex item here, not
               * the card — so without it the list items collapsed to ~89px
               * while the 280px card inside overflowed, leaving the rail's
               * cards overlapping and their titles wrapping to four lines.
               * The card's own shrink-0 could not help; it was not the flex
               * child.
               *
               * hover:z-1 keeps the lifted card's shadow above its neighbour.
               */
              className="flex shrink-0 transition-[z-index] hover:z-1"
            >
              <ProductCard product={product} variant="rail" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
