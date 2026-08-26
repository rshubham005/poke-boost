import type { TFunction } from 'i18next';

import type { Product } from '@/data/products';
import type { Faq } from '@/data/faqs';

/**
 * Localised copy for the data layer.
 *
 * `src/data/products.ts` and `src/data/faqs.ts` hold the English source of
 * record — that is what the client's technical colleague edits, and what the
 * generated docs quote. The translations live in the locale files under
 * `productCopy`, `faqCopy`, `specLabels` and `specValues`, and these helpers
 * resolve one to the other.
 *
 * Every lookup passes the English source as `defaultValue`, so a product added
 * without translations renders in English rather than showing a raw key. Note
 * that a *missing* key would otherwise resolve through the fallback chain to
 * French — hence the explicit English entries in `en.json` rather than relying
 * on the fallback.
 *
 * Spec labels and values are keyed by a slug of the English string rather than
 * per product, because the same 31 labels and 71 values recur across the whole
 * catalogue. Translating "Factory sealed" once covers every sealed product,
 * now and in future.
 */

/** Stable locale key for a free-text spec label or value. */
export function copyKey(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export interface LocalisedProduct {
  name: string;
  shortDescription: string;
  description: string;
  specs: [string, string][];
}

export function localiseProduct(t: TFunction, product: Product): LocalisedProduct {
  return {
    name: t(`productCopy.${product.id}.name`, { defaultValue: product.name }),
    shortDescription: t(`productCopy.${product.id}.shortDescription`, {
      defaultValue: product.shortDescription,
    }),
    description: t(`productCopy.${product.id}.description`, {
      defaultValue: product.description,
    }),
    specs: Object.entries(product.specs ?? {}).map(([label, value]) => [
      t(`specLabels.${copyKey(label)}`, { defaultValue: label }),
      t(`specValues.${copyKey(value)}`, { defaultValue: value }),
    ]),
  };
}

/** Just the name — the common case in cards, rails and search results. */
export function localiseProductName(t: TFunction, product: Product): string {
  return t(`productCopy.${product.id}.name`, { defaultValue: product.name });
}

export interface LocalisedFaq {
  question: string;
  answer: string;
}

export function localiseFaq(t: TFunction, faq: Faq): LocalisedFaq {
  return {
    question: t(`faqCopy.${faq.id}.question`, { defaultValue: faq.question }),
    answer: t(`faqCopy.${faq.id}.answer`, { defaultValue: faq.answer }),
  };
}
