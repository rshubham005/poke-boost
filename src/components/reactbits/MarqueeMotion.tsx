import type { ReactNode } from 'react';
import { LazyMotion, domAnimation } from 'motion/react';

import ScrollVelocityBase from './ScrollVelocity';

/**
 * Lazy chunk boundary for the trust-strip marquee.
 *
 * Same reasoning as BlurTextMotion: keeps `motion` out of the initial bundle.
 * The static fallback in ./index.tsx is a plain scrollable row, so the content
 * is present and readable whether or not this chunk ever arrives.
 */
export default function MarqueeMotion({
  children,
  velocity,
  numCopies,
  className,
}: {
  children: ReactNode;
  velocity: number;
  numCopies: number;
  className?: string;
}) {
  // ScrollVelocity takes a `texts` array of nodes, not children.
  return (
    <LazyMotion features={domAnimation}>
      <ScrollVelocityBase
        texts={[children]}
        velocity={velocity}
        numCopies={numCopies}
        className={className}
      />
    </LazyMotion>
  );
}
