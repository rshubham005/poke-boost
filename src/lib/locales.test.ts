import { describe, it, expect } from 'vitest';

import en from '@/locales/en.json';
import fr from '@/locales/fr.json';
import de from '@/locales/de.json';
// From lib/locales, NOT lib/i18n: importing i18n would initialise i18next and
// reach for `document`, which does not exist in the test environment.
import { SUPPORTED_LOCALES, DEFAULT_LOCALE } from '@/lib/locales';

/**
 * Locale integrity.
 *
 * These exist because the same class of bug reached the client twice: the
 * navigation looked translated while the strings behind it were still English.
 * A key-count check never caught it, because the keys were all present — the
 * *values* were just copies of the English.
 *
 * Two guards, then:
 *   1. Structural — every locale carries exactly the same keys and the same
 *      {{placeholders}}. Since French is the fallback, a key missing from de
 *      or en now surfaces as French text, not English, which is harder to spot.
 *   2. Semantic — no navigation-level string is identical to its English
 *      counterpart unless it is on the allowlist below, with a reason.
 */

const LOCALES = { en, fr, de } as const;

type Flat = Record<string, string>;

function flatten(value: unknown, prefix = ''): Flat {
  if (value === null || typeof value !== 'object') return { [prefix]: String(value) };
  if (Array.isArray(value)) {
    return Object.assign({}, ...value.map((v, i) => flatten(v, `${prefix}[${i}]`)));
  }
  return Object.assign(
    {},
    ...Object.entries(value as Record<string, unknown>).map(([k, v]) =>
      flatten(v, prefix ? `${prefix}.${k}` : k),
    ),
  );
}

const FLAT = {
  en: flatten(en),
  fr: flatten(fr),
  de: flatten(de),
} as const;

const placeholders = (value: string): string =>
  [...value.matchAll(/{{(.*?)}}/g)]
    .map((m) => m[1].trim())
    .sort()
    .join(',');

/**
 * Strings that are legitimately identical to the English.
 *
 * Every entry needs a reason. If you are adding one because a translation is
 * outstanding, do not — leave the test failing.
 */
const ALLOWED_IDENTICAL: Record<string, string> = {
  'categories.displays': 'Standard retail term in all three languages, not untranslated English.',
  'nav.faq': 'Initialism, identical in French and German.',
  'nav.contact': 'Same word in French.',
  'nav.shop': 'Same word in German.',
};

describe('locale files', () => {
  it('declares the same locales as SUPPORTED_LOCALES', () => {
    expect([...SUPPORTED_LOCALES].sort()).toEqual(Object.keys(LOCALES).sort());
  });

  it('has French as the default and fallback locale', () => {
    // If this changes, src/lib/i18n.ts must eagerly import the new default —
    // the fallback bundle cannot be lazy or the first paint has no strings.
    expect(DEFAULT_LOCALE).toBe('fr');
  });

  it.each(['fr', 'de'] as const)('%s has exactly the same keys as en', (locale) => {
    const missing = Object.keys(FLAT.en).filter((k) => !(k in FLAT[locale]));
    const extra = Object.keys(FLAT[locale]).filter((k) => !(k in FLAT.en));
    expect({ missing, extra }).toEqual({ missing: [], extra: [] });
  });

  it.each(['fr', 'de'] as const)('%s preserves every {{placeholder}}', (locale) => {
    const mismatched = Object.keys(FLAT.en).filter(
      (k) => k in FLAT[locale] && placeholders(FLAT.en[k]) !== placeholders(FLAT[locale][k]),
    );
    expect(mismatched).toEqual([]);
  });

  it('German uses Swiss orthography — ss, never ß', () => {
    const offenders = Object.entries(FLAT.de)
      .filter(([, v]) => v.includes('ß'))
      .map(([k]) => k);
    expect(offenders).toEqual([]);
  });

  it.each(['fr', 'de'] as const)(
    '%s translates every navigation string, or allowlists it',
    (locale) => {
      const untranslated = Object.keys(FLAT.en)
        .filter((k) => /^(categories|nav)\./.test(k))
        .filter((k) => FLAT.en[k] === FLAT[locale][k])
        .filter((k) => !(k in ALLOWED_IDENTICAL));

      expect(untranslated).toEqual([]);
    },
  );

  it('covers every product and FAQ in every locale', () => {
    for (const locale of ['en', 'fr', 'de'] as const) {
      const productIds = Object.keys(FLAT[locale]).filter((k) =>
        /^productCopy\.[^.]+\.name$/.test(k),
      );
      const faqIds = Object.keys(FLAT[locale]).filter((k) => /^faqCopy\.[^.]+\.question$/.test(k));
      expect({ locale, products: productIds.length, faqs: faqIds.length }).toEqual({
        locale,
        products: 26,
        faqs: 18,
      });
    }
  });
});
