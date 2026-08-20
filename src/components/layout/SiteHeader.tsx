import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { PATHS } from '@/routes/paths';
import { Logo } from '@/components/ui/Logo';
import { Icon } from '@/components/ui/Icon';
import { Container } from '@/components/ui/Container';
import { MegaMenu } from './MegaMenu';
import { MobileDrawer } from './MobileDrawer';
import { SearchModal } from './SearchModal';
import { LanguageSwitcher } from './LanguageSwitcher';
import { sortedCategories } from '@/data/categories';
import { site } from '@/data/site';

/**
 * Site header.
 *
 * Transparent over the hero, solidifying with a backdrop blur once scrolled.
 * Desktop gets the three-level mega menu; below lg it collapses to a
 * full-screen drawer.
 *
 * Mega-menu interaction: hover opens it, but so do focus and click, because a
 * hover-only menu is unusable by keyboard and on touch. A short close delay
 * stops the panel snapping shut when the pointer crosses the gap between the
 * trigger and the panel.
 */

const CLOSE_DELAY_MS = 120;

export function SiteHeader() {
  const { t } = useTranslation();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  // Solidify on scroll.
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close every overlay on navigation.
  useEffect(() => {
    setOpenCategory(null);
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  // Cmd/Ctrl+K opens search from anywhere.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setSearchOpen(true);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  function openMenu(slug: string) {
    window.clearTimeout(closeTimer.current);
    setOpenCategory(slug);
  }

  function scheduleClose() {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenCategory(null), CLOSE_DELAY_MS);
  }

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-base ease-out-soft',
          scrolled || openCategory
            ? 'border-b border-edge bg-ink/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
        onMouseLeave={scheduleClose}
        // Closing on Escape works wherever focus is inside the header.
        onKeyDown={(event) => {
          if (event.key === 'Escape' && openCategory) setOpenCategory(null);
        }}
      >
        <Container className="flex h-16 items-center justify-between gap-4 md:h-18">
          <Link
            to={PATHS.home}
            className="shrink-0 rounded-sm"
            aria-label={`${site.name} — ${t('nav.home')}`}
          >
            <Logo />
          </Link>

          {/* Desktop nav */}
          <nav aria-label={t('a11y.mainNavigation')} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {sortedCategories.map((category) => {
                const panelId = `megamenu-${category.slug}`;
                const isOpen = openCategory === category.slug;

                return (
                  <li key={category.slug} onMouseEnter={() => openMenu(category.slug)}>
                    <NavLink
                      to={PATHS.category(category.slug)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onFocus={() => openMenu(category.slug)}
                      className={({ isActive }) =>
                        cn(
                          'flex h-10 items-center gap-1 rounded-sm px-3 text-body-s transition-colors duration-quick',
                          isActive || isOpen ? 'text-accent' : 'text-bone hover:text-accent',
                        )
                      }
                    >
                      {t(`categories.${category.slug}`)}
                      <Icon
                        name="chevron-down"
                        className={cn(
                          'h-3 w-3 transition-transform duration-quick',
                          isOpen && 'rotate-180',
                        )}
                      />
                    </NavLink>
                  </li>
                );
              })}

              <li className="ml-2 border-l border-edge pl-2">
                <NavLink
                  to={PATHS.whereToBuy}
                  className={({ isActive }) =>
                    cn(
                      'flex h-10 items-center rounded-sm px-3 text-body-s transition-colors duration-quick',
                      isActive ? 'text-accent' : 'text-bone hover:text-accent',
                    )
                  }
                >
                  {t('nav.whereToBuy')}
                </NavLink>
              </li>
              <li>
                <NavLink
                  to={PATHS.about}
                  className={({ isActive }) =>
                    cn(
                      'flex h-10 items-center rounded-sm px-3 text-body-s transition-colors duration-quick',
                      isActive ? 'text-accent' : 'text-bone hover:text-accent',
                    )
                  }
                >
                  {t('nav.about')}
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Utility cluster */}
          <div className="flex shrink-0 items-center gap-0.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-9 items-center gap-2 rounded-sm px-2 text-mute transition-colors duration-quick hover:text-bone"
            >
              <Icon name="search" className="h-[18px] w-[18px]" />
              <kbd className="hidden rounded-xs border border-edge px-1.5 py-0.5 font-mono text-mono-s text-faint xl:inline-block">
                ⌘K
              </kbd>
              <span className="sr-only">{t('a11y.openSearch')}</span>
            </button>

            <LanguageSwitcher className="hidden sm:block" />

            <a
              href={site.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 w-9 place-items-center rounded-sm text-mute transition-colors duration-quick hover:text-bone sm:grid"
            >
              <Icon name="instagram" className="h-[18px] w-[18px]" />
              <span className="sr-only">
                {t('actions.followInstagram')} ({t('common.opensInNewTab')})
              </span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-sm text-bone transition-colors duration-quick hover:text-accent lg:hidden"
            >
              <Icon name="menu" />
              <span className="sr-only">{t('a11y.openMenu')}</span>
            </button>
          </div>
        </Container>

        {/* Mega-menu panel */}
        {openCategory && (
          <div
            className="hidden lg:block"
            onMouseEnter={() => openMenu(openCategory)}
            onMouseLeave={scheduleClose}
          >
            <MegaMenu
              id={`megamenu-${openCategory}`}
              category={sortedCategories.find((c) => c.slug === openCategory)!}
              onNavigate={() => setOpenCategory(null)}
            />
          </div>
        )}
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onOpenSearch={() => {
          setDrawerOpen(false);
          setSearchOpen(true);
        }}
      />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
