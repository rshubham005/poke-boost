import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { localiseProductName } from '@/lib/copy';
import { formatPrice } from '@/lib/format';
import { searchProducts } from '@/lib/catalogue';
import { useFocusTrap, useScrollLock } from '@/hooks/useFocusTrap';
import { PATHS } from '@/routes/paths';
import { Icon } from '@/components/ui/Icon';
import { Pill } from '@/components/ui/Pill';
import { AVAILABILITY_TONE } from '@/lib/availability';
import { products } from '@/data/products';
import { sortedCategories } from '@/data/categories';
import type { Product } from '@/data/products';
import type { CategorySlug } from '@/data/categories';

/**
 * Command-palette search.
 *
 * Client-side fuzzy search across product name, set name, set code, category
 * and grade. Results group by category and are fully keyboard navigable:
 * ↑/↓ move, Enter opens, Escape closes.
 *
 * Implemented as a combobox with an owned listbox rather than a plain dialog,
 * so screen readers announce the result count and the active option as you
 * type. `aria-activedescendant` keeps DOM focus in the input while the visual
 * highlight moves through the list — the standard pattern for this widget.
 */

export interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const containerRef = useFocusTrap<HTMLDivElement>(open, onClose);
  useScrollLock(open);

  const results = useMemo(() => searchProducts(products, query).slice(0, 24), [query]);

  /** Results grouped by category, preserving relevance order within a group. */
  const grouped = useMemo(() => {
    const groups = new Map<CategorySlug, Product[]>();
    for (const product of results) {
      const existing = groups.get(product.category);
      if (existing) existing.push(product);
      else groups.set(product.category, [product]);
    }
    return Array.from(groups.entries());
  }, [results]);

  /** Flat order for keyboard navigation — must match render order. */
  const flat = useMemo(() => grouped.flatMap(([, items]) => items), [grouped]);

  // Reset the highlighted option and the query during render when the inputs
  // that derive them change. Doing this in an effect would render one frame
  // with a stale highlight, which is visible as a flicker in the result list.
  const [lastQuery, setLastQuery] = useState(query);
  if (lastQuery !== query) {
    setLastQuery(query);
    setActiveIndex(0);
  }

  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (open) setQuery('');
  }

  useEffect(() => {
    if (!open) return;
    // Focus after the trap has run so we win the race for the caret.
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  // Keep the highlighted option scrolled into view.
  useEffect(() => {
    if (!flat.length) return;
    const node = listRef.current?.querySelector(`#search-option-${activeIndex}`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, flat.length]);

  if (!open) return null;

  function goTo(product: Product) {
    onClose();
    navigate(PATHS.product(product.slug));
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (!flat.length) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % flat.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + flat.length) % flat.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      goTo(flat[activeIndex]);
    }
  }

  let optionIndex = -1;

  return (
    <div
      className="fixed inset-0 z-70 flex items-start justify-center overflow-y-auto p-4 pt-[10vh] sm:p-6 sm:pt-[12vh]"
      role="presentation"
    >
      {/* Scrim */}
      <button
        type="button"
        aria-label={t('a11y.closeSearch')}
        onClick={onClose}
        className="bg-ink/85 fixed inset-0 cursor-default backdrop-blur-sm"
        tabIndex={-1}
      />

      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label={t('common.search')}
        tabIndex={-1}
        className="border-edge-strong bg-slab shadow-panel relative w-full max-w-2xl overflow-hidden rounded-lg border"
      >
        {/* Input row */}
        <div className="border-edge flex items-center gap-3 border-b px-4">
          <Icon name="search" className="text-mute h-5 w-5" />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={flat.length ? `search-option-${activeIndex}` : undefined}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t('search.placeholder')}
            className="text-body text-bone placeholder:text-faint h-14 flex-1 bg-transparent outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="button"
            onClick={onClose}
            className="border-edge text-mono-s text-mute duration-quick hover:border-edge-strong hover:text-bone grid h-7 w-7 place-items-center rounded-sm border font-mono uppercase transition-colors"
          >
            esc
            <span className="sr-only">{t('a11y.closeSearch')}</span>
          </button>
        </div>

        {/* Live region so the result count is announced as you type. */}
        <p className="sr-only" role="status" aria-live="polite">
          {query ? t('common.results', { count: results.length }) : ''}
        </p>

        <div
          ref={listRef}
          id="search-results"
          role="listbox"
          aria-label={t('search.resultsFor', { query })}
          className="max-h-[min(28rem,60vh)] overflow-y-auto overscroll-contain"
        >
          {/* Empty query — suggest categories rather than showing nothing. */}
          {!query && (
            <div className="p-4">
              <p className="text-body-s text-bone mb-1">{t('search.startTitle')}</p>
              <p className="text-body-s text-mute mb-4">{t('search.startBody')}</p>
              <ul className="flex flex-wrap gap-2">
                {sortedCategories.map((category) => (
                  <li key={category.slug}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate(PATHS.category(category.slug));
                      }}
                      className="rounded-pill border-edge text-mono-s text-mute duration-quick hover:border-edge-strong hover:text-bone border px-3 py-1.5 font-mono uppercase transition-colors"
                    >
                      {t(`categories.${category.slug}`)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* No matches */}
          {query && results.length === 0 && (
            <div className="p-6 text-center">
              <p className="text-body text-bone">{t('search.emptyTitle')}</p>
              <p className="text-body-s text-mute mt-1.5">{t('search.emptyBody')}</p>
            </div>
          )}

          {/* Grouped results */}
          {grouped.map(([category, items]) => (
            <div key={category} role="group" aria-labelledby={`search-group-${category}`}>
              <p
                id={`search-group-${category}`}
                className="border-edge bg-slab-sunk text-mono-s text-mute sticky top-0 z-1 border-b px-4 py-2 font-mono uppercase"
              >
                {t(`categories.${category}`)}
              </p>
              <ul>
                {items.map((product) => {
                  optionIndex += 1;
                  const index = optionIndex;
                  const isActive = index === activeIndex;

                  return (
                    <li key={product.id}>
                      <button
                        type="button"
                        id={`search-option-${index}`}
                        role="option"
                        aria-selected={isActive}
                        onClick={() => goTo(product)}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={cn(
                          'duration-instant flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors',
                          isActive ? 'bg-slab-raised' : 'bg-transparent',
                        )}
                      >
                        <span className="text-mono-s text-accent w-16 shrink-0 font-mono uppercase">
                          {product.setCode ?? '—'}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="text-body-s text-bone block truncate">
                            {localiseProductName(t, product)}
                          </span>
                        </span>
                        {product.language && (
                          <span className="text-mono-s text-faint shrink-0 font-mono uppercase">
                            {product.language}
                          </span>
                        )}
                        <span className="text-mono-m text-bone shrink-0 font-mono">
                          {formatPrice(product.priceCHF)}
                        </span>
                        <Pill tone={AVAILABILITY_TONE[product.availability]} dot={false}>
                          {t(`availability.${product.availability}`)}
                        </Pill>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Keyboard hint */}
        <div className="border-edge bg-slab-sunk border-t px-4 py-2">
          <p className="text-mono-s text-faint font-mono uppercase">{t('search.navigateHint')}</p>
        </div>
      </div>
    </div>
  );
}
