import { LazyMotion, domAnimation } from 'motion/react';

import BlurTextBase from './BlurText';

/**
 * Lazy chunk boundary for the animated hero headline.
 *
 * Split into its own module so that importing the wrapper in ./index.tsx does
 * not pull the `motion` vendor chunk into the initial bundle. The headline is
 * the page's largest paint; gating it behind ~30 KB of animation library cost
 * real LCP on throttled mobile for a decorative effect.
 */
export default function BlurTextMotion({
  text,
  className,
  delay,
  animateBy,
}: {
  text: string;
  className?: string;
  delay: number;
  animateBy: 'words' | 'letters';
}) {
  return (
    <LazyMotion features={domAnimation}>
      <BlurTextBase
        text={text}
        delay={delay}
        animateBy={animateBy}
        direction="bottom"
        className={className}
        stepDuration={0.32}
        easing={[0.2, 0.8, 0.2, 1]}
      />
    </LazyMotion>
  );
}
