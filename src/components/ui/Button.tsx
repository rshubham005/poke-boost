import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

/**
 * Button — the single action primitive.
 *
 * Renders as <button>, <Link> (internal route) or <a> (external) depending on
 * which of `to` / `href` is supplied, so an outbound Cardmarket CTA and a form
 * submit share one visual contract.
 *
 * Only `primary` uses --color-accent. That is the site's one action colour;
 * status colours never appear here.
 */

type Variant = 'primary' | 'ghost' | 'quiet' | 'outline';
type Size = 'sm' | 'md' | 'lg';

const VARIANTS: Record<Variant, string> = {
  // Solid gold. Ink text on accent measures 9.4:1.
  primary:
    'bg-accent text-ink font-semibold hover:bg-accent-hot active:bg-accent-dim border border-transparent',
  // Outlined, for the secondary CTA sitting beside a primary.
  ghost: 'bg-transparent text-bone border border-edge-strong hover:border-accent hover:text-accent',
  // Text-only, for tertiary actions and "view all" links.
  quiet:
    'bg-transparent text-mute border border-transparent hover:text-bone px-0 underline-offset-4 hover:underline',
  // Filled panel button on --color-slab surfaces.
  outline: 'bg-slab text-bone border border-edge hover:border-edge-strong hover:bg-slab-raised',
};

const SIZES: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-body-s gap-1.5',
  md: 'h-11 px-5 text-body-s gap-2',
  lg: 'h-13 px-6 text-body gap-2.5',
};

const BASE = cn(
  'inline-flex items-center justify-center rounded-md',
  'transition-[background-color,border-color,color,transform] duration-quick ease-out-soft',
  'select-none whitespace-nowrap',
  'active:translate-y-px',
  'disabled:pointer-events-none disabled:opacity-50',
  'aria-disabled:pointer-events-none aria-disabled:opacity-50',
);

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children?: ReactNode;
  /** Renders a trailing arrow. Set automatically for external links. */
  trailingIcon?: ReactNode;
  /** Stretch to the container width. */
  block?: boolean;
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    to?: never;
    href?: never;
  };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    /** Internal route — renders a react-router <Link>. */
    to: string;
    href?: never;
  };

type ButtonAsAnchor = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    /** External URL — renders <a target="_blank" rel="noopener noreferrer">. */
    href: string;
    to?: never;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const ExternalArrow = (
  <svg
    viewBox="0 0 16 16"
    width="13"
    height="13"
    fill="none"
    aria-hidden="true"
    focusable="false"
    className="shrink-0"
  >
    <path
      d="M5 11L11 5M11 5H6M11 5V10"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Button = forwardRef<HTMLButtonElement & HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const {
      variant = 'primary',
      size = 'md',
      className,
      children,
      trailingIcon,
      block = false,
      ...rest
    } = props;

    const classes = cn(BASE, VARIANTS[variant], SIZES[size], block && 'w-full', className);

    // External link.
    if ('href' in rest && rest.href) {
      const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
        href: string;
      };
      return (
        <a
          ref={ref}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorRest}
        >
          {children}
          {trailingIcon ?? ExternalArrow}
        </a>
      );
    }

    // Internal route.
    if ('to' in rest && rest.to) {
      const { to, ...linkRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };
      return (
        <Link ref={ref} to={to} className={classes} {...linkRest}>
          {children}
          {trailingIcon}
        </Link>
      );
    }

    const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button ref={ref} type={buttonRest.type ?? 'button'} className={classes} {...buttonRest}>
        {children}
        {trailingIcon}
      </button>
    );
  },
);
