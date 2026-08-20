import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * Pill — availability and status indicators.
 *
 * Pills are never interactive and never carry --color-accent as an action
 * colour. They use the status token set, each tinted at low alpha with a
 * full-strength text and dot so contrast stays above 4.5:1 on --color-slab.
 */

export type PillTone = 'ok' | 'warn' | 'info' | 'hot' | 'mute' | 'neutral';

const TONES: Record<PillTone, string> = {
  ok: 'bg-ok/10 text-ok border-ok/25',
  warn: 'bg-accent/10 text-accent border-accent/25',
  info: 'bg-info/10 text-info border-info/25',
  hot: 'bg-hot/10 text-hot border-hot/25',
  mute: 'bg-mute/10 text-mute border-mute/25',
  neutral: 'bg-slab-sunk text-bone border-edge',
};

export interface PillProps {
  tone?: PillTone;
  /** Leading status dot. On by default for availability states. */
  dot?: boolean;
  size?: 'sm' | 'md';
  className?: string;
  children: ReactNode;
}

export function Pill({
  tone = 'neutral',
  dot = true,
  size = 'sm',
  className,
  children,
}: PillProps) {
  return (
    <span
      className={cn(
        'rounded-pill inline-flex items-center gap-1.5 border font-mono uppercase',
        size === 'sm' ? 'text-mono-s h-5 px-2' : 'text-mono-m h-7 px-2.5',
        TONES[tone],
        className,
      )}
    >
      {dot && <span aria-hidden="true" className="rounded-pill h-1.5 w-1.5 bg-current" />}
      {children}
    </span>
  );
}
