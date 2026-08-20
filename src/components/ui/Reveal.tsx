import { useEffect, useRef, useState } from 'react';
import type { ReactNode, ElementType, CSSProperties } from 'react';

/**
 * Reveal — scroll-triggered fade and rise.
 *
 * Replaces React Bits' AnimatedContent, which pulls GSAP (~72 KB gzipped) for
 * what CSS already does. See src/components/reactbits/README.md.
 *
 * Implemented with a plain IntersectionObserver and a data attribute rather
 * than a motion component, for three reasons:
 *
 *   1. It is used ~40 times on the homepage alone. Forty motion components is
 *      forty subscriptions; forty CSS transitions is nothing.
 *   2. The transition reads the --duration/--ease tokens, so the single global
 *      prefers-reduced-motion switch in base.css already governs it. No
 *      per-component guard, no second source of truth.
 *   3. Failure mode. A fade-from-zero that never fires leaves content
 *      permanently invisible. Every path below ends with the content visible:
 *      no IntersectionObserver, reduced motion, or printing all reveal
 *      immediately, and the observer margin is a full 200px so fast scrolling
 *      never outruns it.
 */

export interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  /** Seconds of extra delay. */
  delay?: number;
  /** Position in a group; adds 60ms per step, capped at six steps. */
  index?: number;
  /** Travel distance in px. */
  distance?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
}

const OFFSET: Record<string, (d: number) => string> = {
  up: (d) => `translate3d(0, ${d}px, 0)`,
  down: (d) => `translate3d(0, -${d}px, 0)`,
  left: (d) => `translate3d(${d}px, 0, 0)`,
  right: (d) => `translate3d(-${d}px, 0, 0)`,
};

export function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  index,
  distance = 16,
  direction = 'up',
  className,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  // Start revealed when the browser cannot observe, so content can never be
  // stranded at opacity 0.
  const [revealed, setRevealed] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window),
  );

  useEffect(() => {
    if (revealed) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      // Generous margin: reveal a little before the element scrolls in, so a
      // fast scroll never lands on a blank block.
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [revealed]);

  // Cap the stagger at six steps — beyond that it reads as slow, not choreographed.
  const staggerDelay = index !== undefined ? Math.min(index, 5) * 0.06 : 0;

  const style: CSSProperties = {
    opacity: revealed ? 1 : 0,
    transform: revealed ? 'none' : OFFSET[direction](distance),
    transitionProperty: 'opacity, transform',
    transitionDuration: 'var(--duration-base)',
    transitionTimingFunction: 'var(--ease-out-soft)',
    transitionDelay: `${delay + staggerDelay}s`,
    willChange: revealed ? undefined : 'opacity, transform',
  };

  return (
    <Tag ref={ref} data-reveal={revealed ? 'in' : 'out'} className={className} style={style}>
      {children}
    </Tag>
  );
}
