/**
 * Locale constants — pure, no side effects, safe to import anywhere.
 *
 * These live outside `lib/i18n.ts` because importing that module initialises
 * i18next, which touches `document`. Anything that only needs to know *which*
 * locales exist — unit tests, build scripts, the catalogue helpers — should
 * import from here and stay out of the i18n dependency graph.
 *
 * `lib/i18n.ts` re-exports all of these, so existing call sites are unaffected.
 */

/** Display order, default first. Drives the switcher and the hreflang tags. */
export const SUPPORTED_LOCALES = ['fr', 'de', 'en'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

/**
 * The default and fallback locale.
 *
 * "Default" means what the site opens in, and what a missing key falls back to.
 * Browser language is deliberately NOT consulted — see the detection note in
 * `lib/i18n.ts` — so every first-time visitor lands on French and switches from
 * there if they want to.
 *
 * Changing this means changing which locale `lib/i18n.ts` imports eagerly. The
 * fallback bundle cannot be lazy, or the first paint has no strings at all.
 */
export const DEFAULT_LOCALE: Locale = 'fr';

export const LOCALE_STORAGE_KEY = 'pokeboost.locale';

/**
 * Locales still awaiting translation. Surfaced in CLIENT-CONTENT-NEEDED.md.
 * Empty: all three are fully translated, including product and FAQ copy. Add a
 * locale here if one is ever introduced as a stub again.
 */
export const UNTRANSLATED_LOCALES: Locale[] = [];
