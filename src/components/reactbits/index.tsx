import type { ReactNode } from 'react';
import { LazyMotion, domAnimation } from 'motion/react';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import BlurTextBase from './BlurText';
import ScrollVelocityBase from './ScrollVelocity';
import SpotlightCardBase from './SpotlightCard';
import ClickSparkBase from './ClickSpark';

/**
 * Token-styled, reduced-motion-guarded wrappers around the vendored React Bits
 * components.
 *
 * Everything in the app imports from here, never from the raw component files.
 * Two reasons: the raw components ship their own default palettes (React Bits
 * blues and purples), and none of them read prefers-reduced-motion.
 *
 * Guard pattern throughout: when motion is reduced we render the *content*, not
 * a zero-duration animation. An animation that "completes instantly" can still
 * leave an element at opacity 0 if its trigger never fires.
 *
 * Both motion-backed components render inside a LazyMotion boundary using `m`
 * rather than `motion`, which loads only the DOM animation features instead of
 * motion's whole feature set — see the note at the top of each vendored file.
 */

/** Shared LazyMotion boundary. Nesting these is safe and cheap. */
function Motion({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}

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

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <Motion>
      <BlurTextBase
        text={text}
        delay={delay}
        animateBy={animateBy}
        direction="bottom"
        className={className}
        stepDuration={0.32}
        easing={[0.2, 0.8, 0.2, 1]}
      />
    </Motion>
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

  // Static, horizontally scrollable row — the content stays reachable.
  if (reducedMotion) {
    return (
      <div className={`flex scrollbar-none gap-8 overflow-x-auto ${className ?? ''}`}>
        {children}
      </div>
    );
  }

  // ScrollVelocity takes a `texts` array of nodes, not children.
  return (
    <Motion>
      <ScrollVelocityBase
        texts={[children]}
        velocity={velocity}
        numCopies={numCopies}
        className={className}
      />
    </Motion>
  );
}

/* ==================================================================== *
 * SpotlightCard — category tiles.
 * The spotlight is our accent at low alpha, not the component's default blue.
 * ==================================================================== */
export interface SpotlightProps {
  children: ReactNode;
  className?: string;
}

export function Spotlight({ children, className }: SpotlightProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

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
