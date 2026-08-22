import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Class merging, taught about this project's custom Tailwind theme.
 *
 * The plain `twMerge` guesses which class group a utility belongs to from its
 * shape. That guess is wrong for our type scale: it reads `text-body-s`,
 * `text-title` and `text-mono-s` as *colours* rather than font sizes, so
 * `cn('text-ink', 'text-body-s')` silently drops `text-ink`.
 *
 * That is not theoretical — it turned every primary Button's label from
 * --color-ink into inherited --color-bone, which measured 1.8:1 against the
 * gold background and failed the accessibility audit. Registering the custom
 * scales below fixes the whole class of bug at the source.
 *
 * Keep these lists in sync with the @theme block in src/styles/tokens.css.
 */

const FONT_SIZES = [
  'display-xl',
  'display-l',
  'display-m',
  'title',
  'body',
  'body-s',
  'mono-m',
  'mono-s',
  'price',
  'price-s',
];

const COLORS = [
  'ink',
  'slab',
  'slab-sunk',
  'slab-raised',
  'edge',
  'edge-strong',
  'bone',
  'mute',
  'faint',
  'accent',
  'accent-hot',
  'accent-dim',
  'ok',
  'info',
  'hot',
  'holo-a',
  'holo-b',
  'holo-c',
];

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      color: COLORS,
      radius: ['slab', 'slab-inner', 'pill'],
      shadow: ['card', 'lift', 'panel'],
      spacing: ['section', 'gutter'],
    },
    classGroups: {
      // Declared explicitly so these never get read as colours.
      'font-size': [{ text: FONT_SIZES }],
      // Our custom duration utilities (see styles/utilities.css) are named,
      // not numeric, so tailwind-merge cannot recognise them by shape.
      duration: [{ duration: ['instant', 'quick', 'base', 'slow', 'sheen'] }],
    },
  },
});

/**
 * Merge class names, letting later Tailwind utilities win over earlier ones.
 * Every component that accepts a `className` prop routes through this so
 * callers can always override.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
