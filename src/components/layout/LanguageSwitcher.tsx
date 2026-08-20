import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { Icon } from '@/components/ui/Icon';
import { SUPPORTED_LOCALES, setLocale, currentLocale, type Locale } from '@/lib/i18n';

/**
 * UI language switcher.
 *
 * Note this is the *interface* language, not the card language — a
 * German-speaking collector routinely wants Japanese cards, so the two are
 * separate axes throughout the site. The card language filter lives in the
 * catalogue sidebar.
 *
 * Selection persists to localStorage via the i18n detector and updates
 * <html lang> so screen readers switch pronunciation.
 */

export interface LanguageSwitcherProps {
  /** `inline` renders a flat row of buttons, used in the footer and drawer. */
  variant?: 'dropdown' | 'inline';
  className?: string;
}

export function LanguageSwitcher({ variant = 'dropdown', className }: LanguageSwitcherProps) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const active = currentLocale();

  // Close on outside click and on Escape.
  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  function choose(locale: Locale) {
    // setLocale is async now — de/fr bundles are fetched on demand.
    void setLocale(locale);
    setOpen(false);
  }

  if (variant === 'inline') {
    return (
      <div
        className={cn('flex items-center gap-1', className)}
        role="group"
        aria-label={t('a11y.changeLanguage')}
      >
        {SUPPORTED_LOCALES.map((locale) => (
          <button
            key={locale}
            type="button"
            onClick={() => choose(locale)}
            aria-current={locale === active ? 'true' : undefined}
            className={cn(
              'text-mono-s duration-quick rounded-sm px-2 py-1 font-mono uppercase transition-colors',
              locale === active ? 'text-accent' : 'text-mute hover:text-bone',
            )}
          >
            {locale}
            <span className="sr-only"> — {t(`locale.${locale}`)}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="text-mono-s text-mute duration-quick hover:text-bone flex h-9 items-center gap-1.5 rounded-sm px-2 font-mono uppercase transition-colors"
      >
        <Icon name="globe" className="h-4 w-4" />
        {active}
        <Icon
          name="chevron-down"
          className={cn('duration-quick h-3 w-3 transition-transform', open && 'rotate-180')}
        />
        <span className="sr-only">{t('a11y.changeLanguage')}</span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('a11y.changeLanguage')}
          className="border-edge-strong bg-slab shadow-panel absolute top-full right-0 z-50 mt-1 min-w-40 overflow-hidden rounded-md border"
        >
          {SUPPORTED_LOCALES.map((locale) => (
            <li key={locale}>
              <button
                type="button"
                role="option"
                aria-selected={locale === active}
                onClick={() => choose(locale)}
                className={cn(
                  'text-body-s duration-instant flex w-full items-center justify-between gap-4 px-3 py-2 text-left transition-colors',
                  locale === active
                    ? 'bg-slab-raised text-accent'
                    : 'text-bone hover:bg-slab-raised',
                )}
              >
                {t(`locale.${locale}`)}
                <span className="text-mono-s text-faint font-mono uppercase">{locale}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {/*
        Untranslated locales are flagged in dev only, so the gap is impossible
        to forget before launch but never reaches a visitor.
      */}
      {import.meta.env.DEV && i18n.resolvedLanguage !== 'en' && (
        <span className="sr-only">Untranslated locale — English strings shown.</span>
      )}
    </div>
  );
}
