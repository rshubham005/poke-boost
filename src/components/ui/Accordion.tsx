import { useId, useState } from 'react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';
import { Icon } from '@/components/ui/Icon';

/**
 * Accordion — disclosure list.
 *
 * Each row is a <button aria-expanded aria-controls> over a labelled region,
 * which is the pattern assistive tech understands for a disclosure. The heading
 * level is configurable so the accordion never breaks the page's outline: on
 * /faq the questions sit under a topic h2, so they are h3.
 *
 * `allowMultiple` defaults to true. Forcing one-at-a-time is a design
 * preference that costs users the ability to compare two answers.
 */

export interface AccordionItem {
  id: string;
  question: ReactNode;
  answer: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  headingLevel?: 2 | 3 | 4;
  allowMultiple?: boolean;
  /** Ids open on first render. */
  defaultOpen?: string[];
  className?: string;
}

export function Accordion({
  items,
  headingLevel = 3,
  allowMultiple = true,
  defaultOpen = [],
  className,
}: AccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const Heading = `h${headingLevel}` as 'h3';

  function toggle(id: string) {
    setOpen((current) => {
      if (current.includes(id)) return current.filter((entry) => entry !== id);
      return allowMultiple ? [...current, id] : [id];
    });
  }

  return (
    <ul className={cn('divide-edge border-edge divide-y border-y', className)}>
      {items.map((item) => {
        const isOpen = open.includes(item.id);
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;

        return (
          <li key={item.id}>
            <Heading>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="group text-title text-bone duration-quick hover:text-accent flex w-full items-start justify-between gap-4 py-5 text-left transition-colors"
              >
                <span>{item.question}</span>
                <Icon
                  name="chevron-down"
                  className={cn(
                    'text-mute duration-quick group-hover:text-accent mt-1 h-4 w-4 shrink-0 transition-transform',
                    isOpen && 'rotate-180',
                  )}
                />
              </button>
            </Heading>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6"
            >
              {item.answer}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
