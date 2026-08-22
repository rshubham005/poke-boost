import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from '@/locales/en.json';

/**
 * i18n — Swiss market, so three UI locales from day one.
 *
 * `en` is bundled eagerly because it is both the default and the fallback.
 * `de` and `fr` are dynamically imported the first time they are selected,
 * which keeps roughly 18 KB gzipped of translation JSON out of the initial
 * payload for the majority of visitors who never switch.
 *
 * All three locales are fully translated. German uses Swiss orthography — `ss`
 * throughout, never `ß`, which is what a Swiss reader expects.
 *
 * Detection order: localStorage first (an explicit choice sticks), then the
 * browser's Accept-Language, then English.
 *
 * Note the UI locale is separate from a product's card language
 * (EN/DE/FR/JP/IT/ES) — a German-speaking collector often wants Japanese cards.
 */

export const SUPPORTED_LOCALES = ['en', 'de', 'fr'] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_STORAGE_KEY = 'pokeboost.locale';

/**
 * Locales still awaiting translation. Surfaced in CLIENT-CONTENT-NEEDED.md.
 * Empty: de and fr are fully translated. Add a locale here if one is ever
 * introduced as a stub again.
 */
export const UNTRANSLATED_LOCALES: Locale[] = [];

const LAZY_LOCALES: Record<string, () => Promise<{ default: unknown }>> = {
  de: () => import('@/locales/de.json'),
  fr: () => import('@/locales/fr.json'),
};

const loaded = new Set<string>(['en']);

/** Fetch and register a locale bundle once. Safe to call repeatedly. */
async function ensureLocaleLoaded(locale: string): Promise<void> {
  const base = locale.split('-')[0];
  if (loaded.has(base) || !LAZY_LOCALES[base]) return;

  try {
    const module = await LAZY_LOCALES[base]();
    i18n.addResourceBundle(base, 'translation', module.default, true, true);
    loaded.add(base);
  } catch {
    // A failed chunk must not leave the UI blank — English is already loaded
    // as the fallback, so we simply stay on it.
    if (import.meta.env.DEV) console.error(`[i18n] Could not load locale "${base}".`);
  }
}

/**
 * Resolves once i18next has initialised *and* the detected locale's bundle is
 * in memory. main.tsx awaits this before the first render.
 *
 * Without it, a returning German visitor got a visible flash of English: the
 * detector reads `de` from localStorage synchronously, but only `en` is
 * bundled, so the first paint rendered fallback copy and the German swapped in
 * whenever the chunk happened to land. English visitors wait for nothing —
 * their bundle is already in the entry chunk.
 */
export const i18nReady: Promise<void> = i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en } },
    fallbackLng: DEFAULT_LOCALE,
    supportedLngs: [...SUPPORTED_LOCALES],
    // 'de-CH' and 'fr-CH' resolve to 'de' / 'fr', not back to 'en'.
    load: 'languageOnly',
    nonExplicitSupportedLngs: true,
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      lookupLocalStorage: LOCALE_STORAGE_KEY,
      caches: ['localStorage'],
    },
    interpolation: {
      // React already escapes.
      escapeValue: false,
    },
    returnEmptyString: false,
    debug: false,
    react: {
      /*
       * Re-render when a resource bundle is added, not only when the language
       * changes. de/fr arrive via addResourceBundle after a dynamic import; the
       * default binding ('languageChanged' only) meant a bundle could land
       * without anything re-rendering, so whether the page showed German
       * depended on whether the route chunk resolved first.
       */
      bindI18nStore: 'added',
    },
  })
  .then(async () => {
    // The detector may have selected de/fr before its bundle existed.
    await ensureLocaleLoaded(i18n.language);
    /*
     * Set <html lang> here, not at module scope. init() is async, so at module
     * scope resolvedLanguage is still undefined and currentLocale() answers
     * 'en'. And because the detected language never *changes* on a reload,
     * languageChanged never fires to correct it — leaving lang="en" on a page
     * of German text, which is wrong for screen readers and for search engines.
     */
    document.documentElement.lang = currentLocale();
  });

/** Change locale, load its bundle if needed, and keep <html lang> in sync. */
export async function setLocale(locale: Locale): Promise<void> {
  await ensureLocaleLoaded(locale);
  await i18n.changeLanguage(locale);
  document.documentElement.lang = locale;
}

/**
 * The active locale, narrowed to a supported one.
 *
 * Reads `language` (what was asked for) before `resolvedLanguage` (what
 * i18next decided it could serve). That order matters here because bundles are
 * lazy: at init only `en` exists, so i18next resolves a detected `de` down to
 * the fallback and never re-resolves once the German bundle is added. Reading
 * `resolvedLanguage` first therefore reported 'en' for a page rendering German
 * — which put lang="en" on the <html> element and mispronounced the whole site
 * for screen readers.
 *
 * `language` is still filtered through SUPPORTED_LOCALES, so an unsupported
 * browser language falls back correctly.
 */
export function currentLocale(): Locale {
  const active = i18n.language ?? i18n.resolvedLanguage ?? DEFAULT_LOCALE;
  const base = active.split('-')[0] as Locale;
  return SUPPORTED_LOCALES.includes(base) ? base : DEFAULT_LOCALE;
}

// Keep <html lang> in step with every later change. The initial value is set
// in the init().then() above, once the detected language is actually known.
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng.split('-')[0];
});

export default i18n;
