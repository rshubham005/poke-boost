import type { Availability } from '@/data/products';
import type { PillTone } from '@/components/ui/Pill';

/**
 * Availability → status pill tone.
 *
 * Lives outside the component files so importing it does not break React Fast
 * Refresh (a module that exports both components and constants cannot be
 * hot-replaced cleanly).
 *
 * Note `low-stock` reuses the accent rather than introducing a sixth hue, and
 * `sold-out` reuses --color-mute. Status colours never appear on a CTA.
 */
export const AVAILABILITY_TONE: Record<Availability, PillTone> = {
  'in-stock': 'ok',
  'low-stock': 'warn',
  'pre-order': 'info',
  restocking: 'info',
  'sold-out': 'mute',
};
