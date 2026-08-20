import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { formatPrice } from '@/lib/format';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { sortedCategories } from '@/data/categories';
import { availableLanguages, priceBounds } from '@/data/products';
import type { Availability } from '@/data/products';
import type { UseProductsResult } from '@/hooks/useProducts';

/**
 * Filter controls — the same panel powers the desktop sidebar and the mobile
 * bottom sheet, so there is one implementation to keep correct.
 *
 * Every control is a real form control (checkbox, range input) inside a
 * <fieldset><legend> group, so the grouping is exposed to assistive tech rather
 * than implied by a heading.
 *
 * Filter state lives in the URL — see useProducts — so a filtered view can be
 * shared or bookmarked.
 */

const AVAILABILITY_OPTIONS: Availability[] = [
  'in-stock',
  'low-stock',
  'pre-order',
  'restocking',
  'sold-out',
];

function Group({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-edge border-b py-5 first:pt-0 last:border-b-0">
      <legend className="text-mono-s text-mute mb-3 font-mono uppercase">{legend}</legend>
      {children}
    </fieldset>
  );
}

function CheckRow({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  hint?: string;
}) {
  return (
    <label className="group flex cursor-pointer items-center gap-2.5 py-1.5">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden="true"
        className={cn(
          'grid h-4 w-4 shrink-0 place-items-center rounded-xs border transition-colors',
          'duration-quick peer-focus-visible:ring-accent peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[var(--color-ink)]',
          checked ? 'border-accent bg-accent text-ink' : 'border-edge-strong bg-transparent',
        )}
      >
        {checked && <Icon name="check" className="h-3 w-3" strokeWidth={3} />}
      </span>
      <span
        className={cn(
          'text-body-s duration-quick flex-1 transition-colors',
          checked ? 'text-bone' : 'text-mute group-hover:text-bone',
        )}
      >
        {label}
      </span>
      {hint && <span className="text-mono-s text-faint font-mono uppercase">{hint}</span>}
    </label>
  );
}

export interface FilterPanelProps {
  catalogue: UseProductsResult;
  /** Hide the category group on /shop/:category, where it is fixed. */
  hideCategories?: boolean;
  className?: string;
}

export function FilterPanel({ catalogue, hideCategories = false, className }: FilterPanelProps) {
  const { t } = useTranslation();
  const {
    filters,
    toggleCategory,
    toggleLanguage,
    toggleAvailability,
    setGradedOnly,
    setPriceRange,
  } = catalogue;

  // Local mirror so dragging the slider does not rewrite the URL on every frame.
  //
  // Re-synced during render rather than in an effect — this is React's
  // documented pattern for adjusting state when a prop changes, and it avoids
  // the extra render pass an effect would cost.
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice ?? priceBounds.max);
  const [lastUrlMax, setLastUrlMax] = useState(filters.maxPrice);
  if (lastUrlMax !== filters.maxPrice) {
    setLastUrlMax(filters.maxPrice);
    setMaxPrice(filters.maxPrice ?? priceBounds.max);
  }

  return (
    <div className={className}>
      {!hideCategories && (
        <Group legend={t('shop.filters.category')}>
          {sortedCategories.map((category) => (
            <CheckRow
              key={category.slug}
              checked={filters.categories.includes(category.slug)}
              onChange={() => toggleCategory(category.slug)}
              label={t(`categories.${category.slug}`)}
            />
          ))}
        </Group>
      )}

      <Group legend={t('shop.filters.language')}>
        {availableLanguages.map((language) => (
          <CheckRow
            key={language}
            checked={filters.languages.includes(language)}
            onChange={() => toggleLanguage(language)}
            label={t(`languages.${language}`)}
            hint={language}
          />
        ))}
      </Group>

      <Group legend={t('shop.filters.availability')}>
        {AVAILABILITY_OPTIONS.map((availability) => (
          <CheckRow
            key={availability}
            checked={filters.availability.includes(availability)}
            onChange={() => toggleAvailability(availability)}
            label={t(`availability.${availability}`)}
          />
        ))}
      </Group>

      <Group legend={t('shop.filters.price')}>
        <label htmlFor="filter-max-price" className="sr-only">
          {t('shop.filters.maxPrice')}
        </label>
        <input
          id="filter-max-price"
          type="range"
          min={priceBounds.min}
          max={priceBounds.max}
          step={10}
          value={maxPrice}
          onChange={(event) => setMaxPrice(Number(event.target.value))}
          // Commit to the URL on release, not on every frame of the drag.
          onPointerUp={() =>
            setPriceRange(undefined, maxPrice >= priceBounds.max ? undefined : maxPrice)
          }
          onKeyUp={() =>
            setPriceRange(undefined, maxPrice >= priceBounds.max ? undefined : maxPrice)
          }
          aria-valuetext={formatPrice(maxPrice)}
          className="accent-accent bg-edge rounded-pill h-1 w-full cursor-pointer appearance-none"
        />
        <p className="text-mono-s text-mute mt-3 flex justify-between font-mono">
          <span>{formatPrice(priceBounds.min)}</span>
          <span className="text-bone">
            {maxPrice >= priceBounds.max
              ? t('shop.filters.anyPrice')
              : `≤ ${formatPrice(maxPrice)}`}
          </span>
        </p>
      </Group>

      <Group legend={t('shop.filters.grading')}>
        <CheckRow
          checked={filters.gradedOnly}
          onChange={() => setGradedOnly(!filters.gradedOnly)}
          label={t('shop.filters.gradedOnly')}
        />
      </Group>

      {catalogue.hasActiveFilters && (
        <div className="pt-5">
          <Button variant="ghost" size="sm" block onClick={catalogue.clearAll}>
            {t('actions.clearAll')}
          </Button>
        </div>
      )}
    </div>
  );
}
