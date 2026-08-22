/**
 * Imperative motion preference check.
 *
 * The useReducedMotion hook covers render-time decisions. This is for event
 * handlers, where reading the preference at the moment of the interaction is
 * simpler than threading a hook value through — and where the answer is only
 * needed once, not subscribed to.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
