import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import fr from '@/locales/fr.json';
import { SUPPORTED_LOCALES, DEFAULT_LOCALE, LOCALE_STORAGE_KEY, type Locale } from '@/lib/locales';

/**
 * i18n — Swiss market, so three UI locales from day one.
 *
 * FRENCH IS THE DEFAULT. The business is Romandie-facing, so `fr` is bundled
 * eagerly as both the default and the fallback, and `en` / `de` are
 * dynamically imported the first time they are selected. That keeps roughly
 * 20 KB gzipped of translation JSON out of the initial payload for the
 * majority of visitors, who never switch.
 *
 * "Default" here means the site OPENS in French, not merely that French is the
 * fallback. Browser detection used to run ahead of it, which meant a first-time
 * visitor on an en-GB or de-CH browser — most of Switzerland — never saw the
 * French site at all, and the client kept reporting the site as "not in French".
 * `navigator` is therefore out of the detection order: the shop is Romandie-
 * facing, so French is the front door and the switcher in the header is how you
 * leave it. An explicit choice is still remembered, so nobody is made to switch
 * twice.
 *
 * To restore browser-language detection, put 'navigator' back between
 * 'localStorage' and 'htmlTag' below — nothing else depends on its absence.
 *
 * All three locales are fully translated, including product and FAQ copy.
 * German uses Swiss orthography — `ss` throughout, never `ß`.
 *
 * Detection order: localStorage first (an explicit choice sticks), then the
 * <html lang> attribute, which index.html ships as "fr".
 *
 * Note the UI locale is separate from a product's card language
 * (EN/DE/FR/JP/IT/ES) — a French-speaking collector often wants Japanese cards.
 */

/*
 * The locale constants live in lib/locales.ts, which has no side effects.
 * Importing THIS module initialises i18next and reaches for `document`, so
 * anything that only needs to know which locales exist — unit tests, build
 * scripts, pure helpers — must not be forced through it. Re-exported here so
 * existing call sites are unaffected.
 */
export {
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  UNTRANSLATED_LOCALES,
  type Locale,
} from '@/lib/locales';

const LAZY_LOCALES: Record<string, () => Promise<{ default: unknown }>> = {
  en: () => import('@/locales/en.json'),
  de: () => import('@/locales/de.json'),
};

const loaded = new Set<string>(['fr']);

/** Fetch and register a locale bundle once. Safe to call repeatedly. */
async function ensureLocaleLoaded(locale: string): Promise<void> {
  const base = locale.split('-')[0];
  if (loaded.has(base) || !LAZY_LOCALES[base]) return;

  try {
    const module = await LAZY_LOCALES[base]();
    i18n.addResourceBundle(base, 'translation', module.default, true, true);
    loaded.add(base);
  } catch {
    // A failed chunk must not leave the UI blank — French is already loaded
    // as the fallback, so we simply stay on it.
    if (import.meta.env.DEV) console.error(`[i18n] Could not load locale "${base}".`);
  }
}

/**
 * Resolves once i18next has initialised *and* the detected locale's bundle is
 * in memory. main.tsx awaits this before the first render.
 *
 * Without it, a returning German visitor got a visible flash of the fallback
 * language: the detector reads `de` from localStorage synchronously, but only
 * the default locale is bundled, so the first paint rendered fallback copy and
 * the German swapped in whenever the chunk happened to land. French visitors
 * wait for nothing — their bundle is already in the entry chunk.
 */
export const i18nReady: Promise<void> = i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { fr: { translation: fr } },
    fallbackLng: DEFAULT_LOCALE,
    supportedLngs: [...SUPPORTED_LOCALES],
    // 'fr-CH' and 'de-CH' resolve to 'fr' / 'de', not back to the fallback.
    load: 'languageOnly',
    nonExplicitSupportedLngs: true,
    detection: {
      order: ['localStorage', 'htmlTag'],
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
       * changes. en/de arrive via addResourceBundle after a dynamic import; the
       * default binding ('languageChanged' only) meant a bundle could land
       * without anything re-rendering, so whether the page showed German
       * depended on whether the route chunk resolved first.
       */
      bindI18nStore: 'added',
    },
  })
  .then(async () => {
    // The detector may have selected en/de before its bundle existed.
    await ensureLocaleLoaded(i18n.language);
    /*
     * Set <html lang> here, not at module scope. init() is async, so at module
     * scope resolvedLanguage is still undefined and currentLocale() answers with
     * the default. And because the detected language never *changes* on a
     * reload, languageChanged never fires to correct it — leaving lang="fr" on a
     * page of German text, which is wrong for screen readers and search engines.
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
 * lazy: at init only `fr` exists, so i18next resolves a detected `de` down to
 * the fallback and never re-resolves once the German bundle is added. Reading
 * `resolvedLanguage` first therefore reported the fallback for a page rendering
 * German — which put the wrong lang on the <html> element and mispronounced the
 * whole site for screen readers.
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
