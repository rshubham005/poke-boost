import { useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

/**
 * Tabs — WAI-ARIA tabs pattern with manual activation.
 *
 * Arrow keys move focus between tabs, Home/End jump to the ends, and Enter or
 * Space activates. Manual activation (rather than following focus) is the right
 * choice here: the panels hold substantial content, and auto-activating on
 * arrow would make a screen-reader user load three panels to reach the third.
 */

export interface Tab {
  id: string;
  label: string;
  panel: ReactNode;
}

export function Tabs({ tabs, className }: { tabs: Tab[]; className?: string }) {
  const baseId = useId();
  const [active, setActive] = useState(tabs[0]?.id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  function handleKeyDown(event: React.KeyboardEvent, index: number) {
    let next: number | null = null;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;

    if (next === null) return;
    event.preventDefault();
    tabRefs.current[tabs[next].id]?.focus();
  }

  return (
    <div className={className}>
      <div role="tablist" className="border-edge flex gap-1 overflow-x-auto border-b">
        {tabs.map((tab, index) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[tab.id] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-${tab.id}-tab`}
              aria-selected={selected}
              aria-controls={`${baseId}-${tab.id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                'text-mono-s duration-quick -mb-px shrink-0 border-b-2 px-4 py-3 font-mono uppercase transition-colors',
                selected
                  ? 'border-accent text-accent'
                  : 'text-mute hover:text-bone border-transparent',
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-${tab.id}-panel`}
          aria-labelledby={`${baseId}-${tab.id}-tab`}
          hidden={tab.id !== active}
          tabIndex={0}
          className="py-6 outline-none"
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
