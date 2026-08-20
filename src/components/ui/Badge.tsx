import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * Badge — corner markers laid over imagery: NEW, SALE -12%, PRE-ORDER.
 *
 * Distinct from <Pill />: a Pill states a status inline in the card body, a
 * Badge is a solid overlay flag on the image. Solid fills, because a tinted
 * badge over photography cannot guarantee contrast.
 */

export type BadgeTone = 'accent' | 'hot' | 'info' | 'bone' | 'ink';

const TONES: Record<BadgeTone, string> = {
  accent: 'bg-accent text-ink',
  hot: 'bg-hot text-ink',
  info: 'bg-info text-ink',
  bone: 'bg-bone text-ink',
  ink: 'bg-ink/85 text-bone backdrop-blur-sm ring-1 ring-inset ring-edge-strong/60',
};

export interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = 'accent', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex h-5 items-center rounded-xs px-1.5',
        'text-mono-s font-mono font-semibold uppercase',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
