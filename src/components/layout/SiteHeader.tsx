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

  // Close every overlay on navigation, adjusted during render rather than in
  // an effect: an effect would paint one frame of the new route with the old
  // drawer still open over it.
  const routeKey = `${location.pathname}${location.search}`;
  const [lastRoute, setLastRoute] = useState(routeKey);
  if (lastRoute !== routeKey) {
    setLastRoute(routeKey);
    setOpenCategory(null);
    setDrawerOpen(false);
    setSearchOpen(false);
  }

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
      {/*
        onMouseLeave below is a pointer convenience for closing the mega menu,
        not the only way to operate it: each trigger is a real link that opens
        the panel on focus, and Escape closes it from anywhere inside the
        header. There is no keyboard equivalent of "the pointer left the area",
        and giving a banner an interactive role would misdescribe it.
      */}
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
      <header
        className={cn(
          'duration-base ease-out-soft sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter]',
          scrolled || openCategory
            ? 'border-edge bg-ink/85 border-b backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
        onMouseLeave={scheduleClose}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && openCategory) setOpenCategory(null);
        }}
      >
        {/* Bar height is driven by the logo: the client's lockup is stacked, so
            it needs vertical room to stay legible. See the note in Logo.tsx. */}
        <Container className="flex h-18 items-center justify-between gap-3 !px-4 md:h-20 lg:!px-5 xl:!px-6">
          <Link
            to={PATHS.home}
            className="shrink-0 rounded-sm"
            aria-label={`${site.name} — ${t('nav.home')}`}
          >
            <Logo />
          </Link>

          {/* Desktop nav */}
          {/*
            Desktop nav starts at xl, not lg.

            Eight top-level items (six categories plus Where to buy and About)
            need about 860px. At 1024 that left them colliding with each other
            and with the utility cluster. Below xl the full-screen drawer is
            the better answer — it shows the same items with room to read them.
          */}
          <nav aria-label={t('a11y.mainNavigation')} className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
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
                          // whitespace-nowrap is the actual fix here: without it a
                          // multi-word category broke onto a second line and the header
                          // grew. It matters more since the categories took their
                          // official localised names — the French ETB label is
                          // "Coffret Dresseur d'Élite (ETB)", and at 1280px the nav
                          // clears the utility cluster by about 20px. Adding a
                          // seventh category, or a longer label, needs re-measuring.
                          'text-body-s duration-quick flex h-10 items-center gap-0.5 rounded-sm px-2 whitespace-nowrap transition-colors',
                          isActive || isOpen ? 'text-accent' : 'text-bone hover:text-accent',
                        )
                      }
                    >
                      {t(`categories.${category.slug}`)}
                      <Icon
                        name="chevron-down"
                        className={cn(
                          'duration-quick -mr-0.5 h-3 w-3 shrink-0 transition-transform',
                          isOpen && 'rotate-180',
                        )}
                      />
                    </NavLink>
                  </li>
                );
              })}

              <li className="border-edge ml-1.5 border-l pl-1.5">
                <NavLink
                  to={PATHS.whereToBuy}
                  className={({ isActive }) =>
                    cn(
                      'text-body-s duration-quick flex h-10 items-center rounded-sm px-2 whitespace-nowrap transition-colors',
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
                      'text-body-s duration-quick flex h-10 items-center rounded-sm px-2 whitespace-nowrap transition-colors',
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
              className="text-mute duration-quick hover:text-bone flex h-9 items-center gap-2 rounded-sm px-2 transition-colors"
            >
              <Icon name="search" className="h-[18px] w-[18px]" />
              <kbd className="border-edge text-mono-s text-faint hidden rounded-xs border px-1.5 py-0.5 font-mono xl:inline-block">
                ⌘K
              </kbd>
              <span className="sr-only">{t('a11y.openSearch')}</span>
            </button>

            <LanguageSwitcher className="hidden sm:block" />

            <a
              href={site.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-mute duration-quick hover:text-bone hidden h-9 w-9 place-items-center rounded-sm transition-colors sm:grid"
            >
              <Icon name="instagram" className="h-[18px] w-[18px]" />
              <span className="sr-only">
                {t('actions.followInstagram')} ({t('common.opensInNewTab')})
              </span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="text-bone duration-quick hover:text-accent grid h-9 w-9 place-items-center rounded-sm transition-colors xl:hidden"
            >
              <Icon name="menu" />
              <span className="sr-only">{t('a11y.openMenu')}</span>
            </button>
          </div>
        </Container>

        {/* Mega-menu panel */}
        {openCategory && (
          <div
            className="hidden xl:block"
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
