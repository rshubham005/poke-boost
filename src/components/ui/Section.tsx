import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Container } from './Container';

/**
 * Section — vertical rhythm and the standard section header.
 *
 * Every homepage and content block uses this so section spacing, heading
 * levels and the eyebrow/title/action arrangement stay consistent. Supplying
 * `title` renders a labelled landmark; sections without a title stay plain
 * <section> elements so the heading outline never gains empty levels.
 */

export type SectionSurface = 'ink' | 'slab' | 'sunk';

const SURFACES: Record<SectionSurface, string> = {
  ink: 'bg-ink',
  slab: 'bg-slab',
  sunk: 'bg-slab-sunk',
};

export interface SectionProps {
  id?: string;
  /** Small mono line above the title. */
  eyebrow?: string;
  title?: ReactNode;
  /** Supporting line under the title. */
  lede?: ReactNode;
  /** Right-aligned action, typically a "View all" link. */
  action?: ReactNode;
  /** Heading level. Pages have exactly one h1; sections default to h2. */
  headingLevel?: 2 | 3;
  surface?: SectionSurface;
  /** Full-bleed content — the section pads vertically but not horizontally. */
  bleed?: boolean;
  /** Hairline above the section. */
  divided?: boolean;
  /**
   * Skip layout and paint until scrolled near. Use for below-the-fold
   * sections only — see the .defer-paint note in styles/utilities.css.
   */
  deferPaint?: boolean;
  className?: string;
  /** Classes on the inner content wrapper. */
  contentClassName?: string;
  children: ReactNode;
}

export function Section({
  id,
  eyebrow,
  title,
  lede,
  action,
  headingLevel = 2,
  surface = 'ink',
  bleed = false,
  divided = false,
  deferPaint = false,
  className,
  contentClassName,
  children,
}: SectionProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const headingId = id ? `${id}-heading` : undefined;
  const hasHeader = Boolean(eyebrow || title || lede || action);

  return (
    <section
      id={id}
      aria-labelledby={title && headingId ? headingId : undefined}
      className={cn(
        'py-section',
        SURFACES[surface],
        divided && 'border-edge border-t',
        deferPaint && 'defer-paint',
        className,
      )}
    >
      {hasHeader && (
        <Container className="mb-10 md:mb-14">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div className="max-w-2xl">
              {eyebrow && (
                <p className="text-mono-s text-accent mb-3 font-mono uppercase">{eyebrow}</p>
              )}
              {title && (
                <Heading id={headingId} className="text-display-l text-bone">
                  {title}
                </Heading>
              )}
              {lede && <p className="text-body text-mute mt-4">{lede}</p>}
            </div>
            {action && <div className="shrink-0 pb-1">{action}</div>}
          </div>
        </Container>
      )}

      {bleed ? (
        <div className={contentClassName}>{children}</div>
      ) : (
        <Container className={contentClassName}>{children}</Container>
      )}
    </section>
  );
}
