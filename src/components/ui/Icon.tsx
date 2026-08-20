import { cn } from '@/lib/cn';

/**
 * Icon set — hand-drawn, 24×24, 1.5px stroke, currentColor.
 *
 * No icon library. The site needs about fifteen glyphs; an icon package would
 * ship hundreds and cost more than the whole chrome. All are decorative
 * (aria-hidden) — icon-only buttons carry their own sr-only label.
 */

export type IconName =
  | 'search'
  | 'close'
  | 'menu'
  | 'chevron-down'
  | 'chevron-right'
  | 'chevron-left'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'instagram'
  | 'mail'
  | 'globe'
  | 'check'
  | 'shield'
  | 'truck'
  | 'user'
  | 'lock'
  | 'star'
  | 'sliders'
  | 'grid'
  | 'alert';

const PATHS: Record<IconName, React.ReactNode> = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6L6 18" />,
  menu: <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />,
  'chevron-down': <path d="M5.5 9l6.5 6.5L18.5 9" />,
  'chevron-right': <path d="M9 5.5l6.5 6.5L9 18.5" />,
  'chevron-left': <path d="M15 5.5L8.5 12l6.5 6.5" />,
  'arrow-right': <path d="M4 12h15m0 0l-5.5-5.5M19 12l-5.5 5.5" />,
  'arrow-up-right': <path d="M7 17L17 7m0 0H9m8 0v8" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.2 2.4 3.3 5.3 3.3 8.5S14.2 18.1 12 20.5c-2.2-2.4-3.3-5.3-3.3-8.5S9.8 5.9 12 3.5z" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  shield: <path d="M12 3l7 3v5.5c0 4.2-2.8 7.7-7 9.5-4.2-1.8-7-5.3-7-9.5V6l7-3z" />,
  truck: (
    <>
      <path d="M2.5 6.5h11v9h-11z" />
      <path d="M13.5 10h4l3 3v2.5h-7z" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.5 20c0-3.6 3.4-5.8 7.5-5.8s7.5 2.2 7.5 5.8" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="9.5" rx="2" />
      <path d="M8 10.5V7.8a4 4 0 118 0v2.7" />
    </>
  ),
  star: (
    <path d="M12 3.5l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.9l6-.8z" />
  ),
  sliders: (
    <>
      <path d="M4 8h10M18 8h2M4 16h4M12 16h8" />
      <circle cx="16" cy="8" r="2" />
      <circle cx="10" cy="16" r="2" />
    </>
  ),
  grid: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </>
  ),
  alert: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5v5.5M12 16.2v.6" />
    </>
  ),
};

export interface IconProps {
  name: IconName;
  className?: string;
  /** Fill the shape instead of stroking it. Used for star ratings. */
  filled?: boolean;
  strokeWidth?: number;
}

export function Icon({ name, className, filled = false, strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn('h-5 w-5 shrink-0', className)}
    >
      {PATHS[name]}
    </svg>
  );
}
