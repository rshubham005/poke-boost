import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { PATHS } from '@/routes/paths';
import { Logo } from '@/components/ui/Logo';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useFocusTrap, useScrollLock } from '@/hooks/useFocusTrap';
import { sortedCategories } from '@/data/categories';
import { availableLanguages } from '@/data/products';
import { site } from '@/data/site';

/**
 * Mobile navigation drawer — full-screen slide-in with accordion categories.
 *
 * The accordion uses button + aria-expanded + aria-controls over a plain
 * region, not a details/summary element, because the panel needs to animate
 * and details/summary cannot be transitioned reliably across browsers.
 *
 * Only one section is open at a time: on a phone, several open accordions turn
 * the drawer into a scroll marathon.
 */

export interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

export function MobileDrawer({ open, onClose, onOpenSearch }: MobileDrawerProps) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState<string | null>(null);
  const containerRef = useFocusTrap<HTMLDivElement>(open, onClose);
  useScrollLock(open);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-70 xl:hidden" role="presentation">
      <button
        type="button"
        aria-label={t('a11y.closeMenu')}
        onClick={onClose}
        tabIndex={-1}
        className="bg-ink/80 fixed inset-0 cursor-default backdrop-blur-sm"
      />

      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label={t('a11y.mainNavigation')}
        tabIndex={-1}
        className="border-edge bg-ink shadow-panel absolute inset-y-0 right-0 flex w-full max-w-sm flex-col border-l"
      >
        {/* Header row */}
        <div className="border-edge flex h-16 shrink-0 items-center justify-between border-b px-5">
          <Link to={PATHS.home} onClick={onClose} className="rounded-sm">
            <Logo />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="text-bone duration-quick hover:text-accent grid h-9 w-9 place-items-center rounded-sm transition-colors"
          >
            <Icon name="close" />
            <span className="sr-only">{t('a11y.closeMenu')}</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain">
          {/* Search trigger */}
          <div className="border-edge border-b p-5">
            <button
              type="button"
              onClick={onOpenSearch}
              className="border-edge-strong bg-slab text-body-s text-mute duration-quick hover:border-accent flex h-11 w-full items-center gap-3 rounded-md border px-3 text-left transition-colors"
            >
              <Icon name="search" className="h-[18px] w-[18px]" />
              {t('search.placeholder')}
            </button>
          </div>

          {/* Category accordion */}
          <nav aria-label={t('a11y.mainNavigation')}>
            <ul className="divide-edge border-edge divide-y border-b">
              {sortedCategories.map((category) => {
                const isExpanded = expanded === category.slug;
                const panelId = `drawer-panel-${category.slug}`;

                return (
                  <li key={category.slug}>
                    <div className="flex items-stretch">
                      <Link
                        to={PATHS.category(category.slug)}
                        onClick={onClose}
                        className="text-title text-bone duration-quick hover:text-accent flex-1 px-5 py-4 transition-colors"
                      >
                        {t(`categories.${category.slug}`)}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={() => setExpanded(isExpanded ? null : category.slug)}
                        className="border-edge text-mute duration-quick hover:text-bone grid w-14 shrink-0 place-items-center border-l transition-colors"
                      >
                        <Icon
                          name="chevron-down"
                          className={cn(
                            'duration-quick transition-transform',
                            isExpanded && 'rotate-180',
                          )}
                        />
                        <span className="sr-only">
                          {t(`categories.${category.slug}`)} — {t('common.more')}
                        </span>
                      </button>
                    </div>

                    {isExpanded && (
                      <div id={panelId} className="bg-slab-sunk px-5 py-4">
                        <p className="text-mono-s text-mute mb-2 font-mono uppercase">
                          {t('nav.allCategories')}
                        </p>
                        <ul className="mb-4 space-y-0.5">
                          {category.subcategories.map((sub) => (
                            <li key={sub.id}>
                              <Link
                                to={`${PATHS.category(category.slug)}?sub=${encodeURIComponent(sub.id)}`}
                                onClick={onClose}
                                className="text-body-s text-bone duration-quick hover:text-accent block rounded-sm py-1.5 transition-colors"
                              >
                                {t(`categoryCopy.${category.slug}.subs.${sub.id}`)}
                              </Link>
                            </li>
                          ))}
                        </ul>

                        {/* Graded slabs are bought by cert number, not by print
                            language — no language row for that category. */}
                        {category.slug !== 'graded' && (
                          <>
                            <p className="text-mono-s text-mute mb-2 font-mono uppercase">
                              {t('nav.shopByLanguage')}
                            </p>
                            <ul className="flex flex-wrap gap-1.5">
                              {availableLanguages.map((language) => (
                                <li key={language}>
                                  <Link
                                    to={`${PATHS.category(category.slug)}?lang=${language}`}
                                    onClick={onClose}
                                    className="rounded-pill border-edge text-mono-s text-mute duration-quick hover:border-edge-strong hover:text-bone block border px-2.5 py-1 font-mono uppercase transition-colors"
                                  >
                                    {language}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Flat links */}
            <ul className="divide-edge border-edge divide-y border-b">
              {[
                { to: PATHS.shop, label: t('nav.shop') },
                { to: PATHS.whereToBuy, label: t('nav.whereToBuy') },
                { to: PATHS.about, label: t('nav.about') },
                { to: PATHS.faq, label: t('nav.faq') },
                { to: PATHS.contact, label: t('nav.contact') },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={onClose}
                    className="text-body text-mute duration-quick hover:text-bone block px-5 py-3.5 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Outbound CTAs — the "where to buy" seam, present even in the drawer */}
          <div className="space-y-2 p-5">
            <p className="text-mono-s text-mute mb-3 font-mono uppercase">{t('nav.whereToBuy')}</p>
            <Button href={site.storefronts.ricardo.url} variant="primary" size="md" block>
              {t('actions.buyOnRicardo')}
            </Button>
            {/* Instagram is discovery, not a second checkout — hence the quieter
                variant and the "see new stock" label rather than "buy". */}
            <Button href={site.social.instagram.url} variant="ghost" size="md" block>
              {t('actions.followInstagram')}
            </Button>
          </div>
        </div>

        {/* Footer row */}
        <div className="border-edge flex shrink-0 items-center justify-between border-t px-5 py-3">
          <LanguageSwitcher variant="inline" />
          <a
            href={site.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-mute duration-quick hover:text-bone grid h-9 w-9 place-items-center rounded-sm transition-colors"
          >
            <Icon name="instagram" className="h-[18px] w-[18px]" />
            <span className="sr-only">
              {t('actions.followInstagram')} ({t('common.opensInNewTab')})
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
