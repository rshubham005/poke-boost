import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Pill } from '@/components/ui/Pill';
import { ProductCard, ProductCardSkeleton } from '@/components/product/ProductCard';
import { FilterPanel } from './FilterPanel';
import { useFocusTrap, useScrollLock } from '@/hooks/useFocusTrap';
import { SORT_KEYS, type SortKey, type CatalogueFilters } from '@/lib/catalogue';
import { PATHS } from '@/routes/paths';
import type { UseProductsResult } from '@/hooks/useProducts';

/**
 * Catalogue view — filters, sort, active-filter chips and the results grid.
 *
 * Shared by /shop and /shop/:category so the two pages cannot drift apart.
 * Desktop puts filters in a sticky sidebar; below lg they move into a bottom
 * sheet, which is the reachable half of a phone screen.
 *
 * The skeleton state is deliberately brief. Filtering is synchronous over ~28
 * in-memory products, so a real loading state would be a lie; the short
 * skeleton exists to stop the grid snapping between layouts, which reads as a
 * glitch rather than a change.
 */

const SKELETON_MS = 180;

function useFilterTransition(signature: string) {
  const [pending, setPending] = useState(false);
  const [lastSignature, setLastSignature] = useState(signature);

  // Flip to pending during render when the query changes, rather than in an
  // effect — an effect would render the new results once and then immediately
  // re-render them as a skeleton, which is a visible flicker.
  if (lastSignature !== signature) {
    setLastSignature(signature);
    setPending(true);
  }

  useEffect(() => {
    if (!pending) return;
    const timer = window.setTimeout(() => setPending(false), SKELETON_MS);
    return () => window.clearTimeout(timer);
  }, [pending]);

  return pending;
}

/** Chips for each active filter, each individually removable. */
function ActiveFilters({ catalogue }: { catalogue: UseProductsResult }) {
  const { t } = useTranslation();
  const { filters } = catalogue;

  const chips: { key: string; label: string; remove: () => void }[] = [
    ...filters.languages.map((language) => ({
      key: `lang-${language}`,
      label: t(`languages.${language}`),
      remove: () => catalogue.toggleLanguage(language),
    })),
    ...filters.availability.map((availability) => ({
      key: `stock-${availability}`,
      label: t(`availability.${availability}`),
      remove: () => catalogue.toggleAvailability(availability),
    })),
    ...filters.categories.map((category) => ({
      key: `cat-${category}`,
      label: t(`categories.${category}`),
      remove: () => catalogue.toggleCategory(category),
    })),
  ];

  if (filters.gradedOnly) {
    chips.push({
      key: 'graded',
      label: t('shop.filters.gradedOnly'),
      remove: () => catalogue.setGradedOnly(false),
    });
  }
  if (filters.maxPrice !== undefined) {
    chips.push({
      key: 'price',
      label: t('shop.filters.upTo', { price: filters.maxPrice }),
      remove: () => catalogue.setPriceRange(undefined, undefined),
    });
  }
  if (filters.query.trim()) {
    chips.push({
      key: 'query',
      label: `“${filters.query}”`,
      remove: () => catalogue.setQuery(''),
    });
  }

  if (chips.length === 0) return null;

  return (
    <ul className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <li key={chip.key}>
          <button
            type="button"
            onClick={chip.remove}
            className="rounded-pill border-edge-strong text-mono-s text-bone duration-quick hover:border-accent hover:text-accent flex items-center gap-1.5 border px-2.5 py-1 font-mono uppercase transition-colors"
          >
            {chip.label}
            <Icon name="close" className="h-3 w-3" strokeWidth={2} />
            <span className="sr-only">{t('actions.clearFilter', { filter: chip.label })}</span>
          </button>
        </li>
      ))}
      <li>
        <button
          type="button"
          onClick={catalogue.clearAll}
          className="text-mono-s text-mute duration-quick hover:text-bone rounded-sm px-2 py-1 font-mono uppercase underline-offset-4 transition-colors hover:underline"
        >
          {t('actions.clearAll')}
        </button>
      </li>
    </ul>
  );
}

function SortSelect({ value, onChange }: { value: SortKey; onChange: (v: SortKey) => void }) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="catalogue-sort" className="text-mono-s text-mute font-mono uppercase">
        {t('shop.sort.label')}
      </label>
      <select
        id="catalogue-sort"
        value={value}
        onChange={(event) => onChange(event.target.value as SortKey)}
        className="border-edge-strong bg-slab text-body-s text-bone duration-quick focus:border-accent h-9 rounded-sm border px-2.5 transition-colors"
      >
        {SORT_KEYS.map((key) => (
          <option key={key} value={key}>
            {t(`shop.sort.${key}`)}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Bottom sheet holding the same FilterPanel on small screens. */
function FilterSheet({
  open,
  onClose,
  catalogue,
  hideCategories,
}: {
  open: boolean;
  onClose: () => void;
  catalogue: UseProductsResult;
  hideCategories?: boolean;
}) {
  const { t } = useTranslation();
  const ref = useFocusTrap<HTMLDivElement>(open, onClose);
  useScrollLock(open);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-70 lg:hidden" role="presentation">
      <button
        type="button"
        tabIndex={-1}
        aria-label={t('common.close')}
        onClick={onClose}
        className="bg-ink/80 fixed inset-0 cursor-default backdrop-blur-sm"
      />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={t('shop.filters.title')}
        tabIndex={-1}
        className="border-edge bg-ink shadow-panel absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-lg border-t"
      >
        <div className="border-edge flex shrink-0 items-center justify-between border-b px-5 py-4">
          <h2 className="text-title text-bone">{t('shop.filters.title')}</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-bone duration-quick hover:text-accent grid h-9 w-9 place-items-center rounded-sm transition-colors"
          >
            <Icon name="close" />
            <span className="sr-only">{t('common.close')}</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5">
          <FilterPanel catalogue={catalogue} hideCategories={hideCategories} />
        </div>

        <div className="border-edge shrink-0 border-t p-5">
          <Button block onClick={onClose}>
            {t('shop.showResults', { count: catalogue.results.length })}
          </Button>
        </div>
      </div>
    </div>
  );
}

export interface CatalogueViewProps {
  catalogue: UseProductsResult;
  hideCategories?: boolean;
}

export function CatalogueView({ catalogue, hideCategories = false }: CatalogueViewProps) {
  const { t } = useTranslation();
  const [sheetOpen, setSheetOpen] = useState(false);

  // Re-run the skeleton whenever the effective query changes.
  const signature = JSON.stringify([catalogue.filters, catalogue.sort] as [
    CatalogueFilters,
    SortKey,
  ]);
  const pending = useFilterTransition(signature);

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-24">
          <h2 className="text-title text-bone border-edge mb-4 border-b pb-4">
            {t('shop.filters.title')}
          </h2>
          <FilterPanel catalogue={catalogue} hideCategories={hideCategories} />
        </div>
      </aside>

      <div>
        {/* Toolbar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-mono-m text-mute font-mono uppercase" role="status" aria-live="polite">
            {t('common.results', { count: catalogue.results.length })}
            {catalogue.results.length !== catalogue.total && (
              <span className="text-faint"> / {catalogue.total}</span>
            )}
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="border-edge-strong text-body-s text-bone duration-quick hover:border-accent flex h-9 items-center gap-2 rounded-sm border px-3 transition-colors lg:hidden"
            >
              <Icon name="sliders" className="h-4 w-4" />
              {t('shop.filters.title')}
              {catalogue.activeCount > 0 && (
                <Pill tone="warn" dot={false}>
                  {catalogue.activeCount}
                </Pill>
              )}
            </button>

            <SortSelect value={catalogue.sort} onChange={catalogue.setSort} />
          </div>
        </div>

        {catalogue.hasActiveFilters && (
          <div className="mb-6">
            <ActiveFilters catalogue={catalogue} />
          </div>
        )}

        {/*
          The results grid needs its own heading. Product card titles are h3,
          and on mobile the sidebar carrying the only h2 is display:none — so
          without this the outline skips h1 -> h3 and fails heading-order.
        */}
        <h2 className="sr-only">{t('shop.resultsHeading')}</h2>

        {/* Results */}
        {pending ? (
          <ul className={cn('grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4')}>
            {Array.from({ length: 6 }, (_, index) => (
              <li key={index}>
                <ProductCardSkeleton />
              </li>
            ))}
          </ul>
        ) : catalogue.results.length === 0 ? (
          <div className="border-edge bg-slab rounded-lg border border-dashed p-10 text-center">
            <h3 className="text-display-m text-bone">{t('shop.empty.title')}</h3>
            <p className="text-body text-mute mx-auto mt-3 max-w-md">{t('shop.empty.body')}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button onClick={catalogue.clearAll}>{t('actions.clearAll')}</Button>
              <Button to={PATHS.shop} variant="ghost">
                {t('shop.empty.browseAll')}
              </Button>
            </div>
          </div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {catalogue.results.map((product, index) => (
              <li key={product.id} className="flex">
                <ProductCard product={product} className="w-full" priority={index < 4} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <FilterSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        catalogue={catalogue}
        hideCategories={hideCategories}
      />
    </div>
  );
}
