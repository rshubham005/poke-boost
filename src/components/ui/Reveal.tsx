import { motion } from 'motion/react';
import type { ReactNode, ElementType } from 'react';

import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Reveal — scroll-triggered fade and rise.
 *
 * This replaces React Bits' AnimatedContent, which pulls GSAP (~72 KB gzipped)
 * for what `motion` already does. See src/components/reactbits/README.md.
 *
 * Under prefers-reduced-motion it renders a plain element with no animation and
 * no motion component at all — the content is simply there, at full opacity.
 * That matters: an opacity animation that "completes instantly" can still leave
 * content invisible if the observer never fires.
 */

export interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  /** Seconds. Use with `index` for staggered groups. */
  delay?: number;
  /** Position in a group; multiplied by 0.06s and capped at six steps. */
  index?: number;
  /** Travel distance in px. */
  distance?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
}

const AXIS = {
  up: (d: number) => ({ y: d }),
  down: (d: number) => ({ y: -d }),
  left: (d: number) => ({ x: d }),
  right: (d: number) => ({ x: -d }),
};

export function Reveal({
  children,
  as = 'div',
  delay = 0,
  index,
  distance = 16,
  direction = 'up',
  className,
}: RevealProps) {
  const reducedMotion = useReducedMotion();
  const Tag = as;

  if (reducedMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  // Cap the stagger at six steps — beyond that it reads as slow, not choreographed.
  const staggerDelay = index !== undefined ? Math.min(index, 5) * 0.06 : 0;
  const MotionTag = motion[as as 'div'] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, ...AXIS[direction](distance) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{
        duration: 0.32,
        delay: delay + staggerDelay,
        ease: [0.2, 0.8, 0.2, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
