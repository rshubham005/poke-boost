import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from '@/locales/en.json';
import de from '@/locales/de.json';
import fr from '@/locales/fr.json';

/**
 * i18n — Swiss market, so three UI locales from day one.
 *
 * `en` is fully populated. `de` and `fr` are stubbed with English values and
 * carry a `_todo` marker at the root of each file; every untranslated key is
 * listed in CLIENT-CONTENT-NEEDED.md.
 *
 * Detection order: localStorage first (an explicit choice sticks), then the
 * browser's Accept-Language, then English. Note that the UI locale is separate
 * from a product's card language (EN/DE/FR/JP/IT/ES) — a German-speaking
 * collector often wants Japanese cards.
 */

export const SUPPORTED_LOCALES = ['en', 'de', 'fr'] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_STORAGE_KEY = 'pokeboost.locale';

/** Locales still awaiting translation — used to surface a dev-only warning. */
export const UNTRANSLATED_LOCALES: Locale[] = ['de', 'fr'];

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      de: { translation: de },
      fr: { translation: fr },
    },
    fallbackLng: DEFAULT_LOCALE,
    supportedLngs: [...SUPPORTED_LOCALES],
    // 'de-CH' and 'fr-CH' should resolve to 'de' / 'fr', not fall back to 'en'.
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
  });

/** Change locale, persist it, and keep <html lang> in sync for a11y and SEO. */
export function setLocale(locale: Locale) {
  void i18n.changeLanguage(locale);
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
