import { Suspense, lazy } from 'react';
import type { ReactNode } from 'react';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useDeferredMount } from '@/hooks/useDeferredMount';
import SpotlightCardBase from './SpotlightCard';
import ClickSparkBase from './ClickSpark';

/**
 * Token-styled, reduced-motion-guarded wrappers around the vendored React Bits
 * components.
 *
 * Everything in the app imports from here, never from the raw component files.
 * Three reasons:
 *
 *  1. The raw components ship their own default palettes (React Bits blues and
 *     purples). These wrappers pass our tokens instead.
 *  2. None of them read prefers-reduced-motion.
 *  3. The two motion-backed ones are lazy-loaded here, which keeps the `motion`
 *     vendor chunk (~30 KB gzipped) off the critical path. That matters: the
 *     hero headline is the largest paint on the page, and gating it behind an
 *     animation library cost real LCP on throttled mobile. The Suspense
 *     fallback is the *actual content*, unanimated — so the text is on screen
 *     at first paint either way, and the animation is an upgrade rather than a
 *     prerequisite.
 *
 * Guard pattern throughout: when motion is reduced we render the content, not
 * a zero-duration animation. An animation that "completes instantly" can still
 * leave an element at opacity 0 if its trigger never fires.
 *
 * Inside those lazy chunks, both components use `m` with a LazyMotion boundary
 * rather than `motion`, which loads only the DOM animation features instead of
 * motion's whole feature set — see the note at the top of each vendored file.
 */

const LazyBlurText = lazy(() => import('./BlurTextMotion'));
const LazyMarquee = lazy(() => import('./MarqueeMotion'));

/* ==================================================================== *
 * BlurText — hero headline.
 * Substitutes SplitText, which requires GSAP. See ./README.md.
 * ==================================================================== */
export interface HeroTextProps {
  text: string;
  className?: string;
  /** Per-word delay in ms. */
  delay?: number;
  animateBy?: 'words' | 'letters';
}

export function HeroText({ text, className, delay = 90, animateBy = 'words' }: HeroTextProps) {
  const reducedMotion = useReducedMotion();
  const ready = useDeferredMount();
  const plain = <span className={className}>{text}</span>;

  // Held back until the page has loaded and the browser is idle. The headline
  // is the hero's largest paint and must never wait on an animation chunk.
  if (reducedMotion || !ready) return plain;

  return (
    <Suspense fallback={plain}>
      <LazyBlurText text={text} className={className} delay={delay} animateBy={animateBy} />
    </Suspense>
  );
}

/* ==================================================================== *
 * ScrollVelocity — trust strip marquee.
 * Speed is deliberately low: this is a legibility device, not a spectacle.
 * ==================================================================== */
export interface MarqueeProps {
  children: ReactNode;
  velocity?: number;
  className?: string;
  numCopies?: number;
}

export function Marquee({ children, velocity = 22, className, numCopies = 4 }: MarqueeProps) {
  const reducedMotion = useReducedMotion();
  const ready = useDeferredMount();

  // Static, horizontally scrollable row — the content stays reachable.
  const plain = (
    <div className={`flex scrollbar-none gap-8 overflow-x-auto ${className ?? ''}`}>{children}</div>
  );

  if (reducedMotion || !ready) return plain;

  return (
    <Suspense fallback={plain}>
      <LazyMarquee velocity={velocity} numCopies={numCopies} className={className}>
        {children}
      </LazyMarquee>
    </Suspense>
  );
}

/* ==================================================================== *
 * SpotlightCard — category tiles. Zero runtime dependencies, so it stays
 * in the main bundle.
 * ==================================================================== */
export interface SpotlightProps {
  children: ReactNode;
  className?: string;
}

export function Spotlight({ children, className }: SpotlightProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return <div className={className}>{children}</div>;

  return (
    // --color-accent #E5A94E at 14% — quiet enough to stay a hint, not a glow.
    <SpotlightCardBase className={className} spotlightColor="rgba(229, 169, 78, 0.14)">
      {children}
    </SpotlightCardBase>
  );
}

/* ==================================================================== *
 * ClickSpark — tactile feedback on the primary CTA only.
 * Used once, on the hero. Sparks everywhere would be noise.
 * ==================================================================== */
export interface SparkProps {
  children: ReactNode;
}

export function Spark({ children }: SparkProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return <>{children}</>;

  return (
    <ClickSparkBase
      sparkColor="#E5A94E"
      sparkSize={7}
      sparkRadius={16}
      sparkCount={7}
      duration={380}
      easing="ease-out"
    >
      {children}
    </ClickSparkBase>
  );
}
