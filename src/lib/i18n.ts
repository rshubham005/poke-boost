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
 * `de` and `fr` are currently stubbed with English values and carry a `_todo`
 * marker at the root of each file; every untranslated key is listed in
 * CLIENT-CONTENT-NEEDED.md.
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

/** Locales still awaiting translation. Surfaced in CLIENT-CONTENT-NEEDED.md. */
export const UNTRANSLATED_LOCALES: Locale[] = ['de', 'fr'];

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

void i18n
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
  })
  .then(() => {
    // The detector may have selected de/fr before its bundle existed.
    void ensureLocaleLoaded(i18n.language);
  });

/** Change locale, load its bundle if needed, and keep <html lang> in sync. */
export async function setLocale(locale: Locale): Promise<void> {
  await ensureLocaleLoaded(locale);
  await i18n.changeLanguage(locale);
  document.documentElement.lang = locale;
}

/** The active locale, narrowed to a supported one. */
export function currentLocale(): Locale {
  const resolved = i18n.resolvedLanguage ?? i18n.language ?? DEFAULT_LOCALE;
  const base = resolved.split('-')[0] as Locale;
  return SUPPORTED_LOCALES.includes(base) ? base : DEFAULT_LOCALE;
}

// Keep <html lang> correct on first paint and on every later change.
document.documentElement.lang = currentLocale();
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng.split('-')[0];
});

export default i18n;
