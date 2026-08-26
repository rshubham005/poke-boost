import { site } from '@/data/site';
import { currentLocale } from '@/lib/i18n';

/**
 * Formatting helpers.
 *
 * Swiss conventions throughout: prices in CHF with de-CH grouping (1'234.50,
 * apostrophe thousands separator), and dates in the Swiss short form.
 *
 * Prices are formatted the same way in every locale, on purpose — the figure
 * has to match the Ricardo listing a buyer is comparing it against, and fr-CH
 * would render 1'234,50 against Ricardo's 1'234.50.
 *
 * Dates and month names DO follow the active UI locale. They used to be
 * hardcoded: formatMonthYear defaulted to 'en-GB', so the reviews section
 * printed "August 2026" on a French page.
 */

/** Swiss regional variant of the active UI locale, e.g. 'fr' -> 'fr-CH'. */
function swissLocale(): string {
  return `${currentLocale()}-CH`;
}

const priceFormatter = new Intl.NumberFormat(site.locale.numberFormat, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * "CHF 289.00" — the currency code sits before the figure, as it does on
 * Swiss price tags and on both marketplaces we link to.
 */
export function formatPrice(amount: number): string {
  return `${site.locale.currency} ${priceFormatter.format(amount)}`;
}

/** Bare figure without the currency code, for tight table cells. */
export function formatAmount(amount: number): string {
  return priceFormatter.format(amount);
}

/** "14.08.2026" — numeric, so it reads the same in all three locales. */
export function formatDate(iso: string, locale = swissLocale()): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

/** "août 2026" — used on reviews where the exact day adds nothing. */
export function formatMonthYear(iso: string, locale = swissLocale()): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(date);
}

/**
 * Minimal markdown for product and FAQ copy: blank-line paragraphs, **bold**,
 * and `- ` bullet lists. Deliberately not a full parser — a markdown library
 * would cost more than the four features this content actually uses.
 *
 * Returns a structure rather than HTML so the renderer stays in React and
 * there is no dangerouslySetInnerHTML anywhere in the codebase.
 */
export type MarkdownBlock =
  { type: 'paragraph'; spans: MarkdownSpan[] } | { type: 'list'; items: MarkdownSpan[][] };

export type MarkdownSpan = { text: string; bold: boolean };

function parseSpans(line: string): MarkdownSpan[] {
  const spans: MarkdownSpan[] = [];
  const pattern = /\*\*([^*]+)\*\*/g;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(line)) !== null) {
    if (match.index > cursor) {
      spans.push({ text: line.slice(cursor, match.index), bold: false });
    }
    spans.push({ text: match[1], bold: true });
    cursor = match.index + match[0].length;
  }
  if (cursor < line.length) spans.push({ text: line.slice(cursor), bold: false });

  return spans.length ? spans : [{ text: line, bold: false }];
}

export function parseMarkdown(source: string): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];

  for (const chunk of source.split(/\n{2,}/)) {
    const lines = chunk
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    if (!lines.length) continue;

    if (lines.every((line) => line.startsWith('- '))) {
      blocks.push({ type: 'list', items: lines.map((line) => parseSpans(line.slice(2))) });
    } else {
      blocks.push({ type: 'paragraph', spans: parseSpans(lines.join(' ')) });
    }
  }

  return blocks;
}

/** Truncate on a word boundary, for meta descriptions. */
export function truncate(value: string, max: number): string {
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : max)}…`;
}

/** Strip markdown syntax for use in meta tags and JSON-LD. */
export function plainText(source: string): string {
  return source.replace(/\*\*/g, '').replace(/^- /gm, '').replace(/\s+/g, ' ').trim();
}
