import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * Container — horizontal rhythm.
 *
 * One max-width (1320px) and token-driven gutters that step up at 768 / 1024 /
 * 1440. Nothing on the site sets its own page padding; everything goes through
 * here, which is what keeps the 360px floor free of horizontal scroll.
 */
export interface ContainerProps {
  as?: ElementType;
  /** `prose` narrows to 68ch for long-form legal and about copy. */
  width?: 'site' | 'prose' | 'wide';
  /** Suppress the horizontal gutters (for full-bleed children). */
  bleed?: boolean;
  className?: string;
  children: ReactNode;
}

const WIDTHS = {
  site: 'max-w-site',
  prose: 'max-w-prose',
  wide: 'max-w-none',
} as const;

export function Container({
  as: Tag = 'div',
  width = 'site',
  bleed = false,
  className,
  children,
}: ContainerProps) {
  return (
    // px-gutter compiles to padding-inline: var(--spacing-gutter), which the
    // breakpoint overrides in base.css redefine — no responsive variants needed.
    <Tag className={cn('mx-auto w-full', WIDTHS[width], !bleed && 'px-gutter', className)}>
      {children}
    </Tag>
  );
}
