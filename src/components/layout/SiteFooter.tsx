import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { PATHS } from '@/routes/paths';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { Icon } from '@/components/ui/Icon';
import { LanguageSwitcher } from './LanguageSwitcher';
import { NewsletterForm } from './NewsletterForm';
import { sortedCategories } from '@/data/categories';
import { site } from '@/data/site';

/**
 * Site footer.
 *
 * Four columns plus a newsletter band above and a trust row below. The legal
 * column is not optional in Switzerland — the Impressum link must be reachable
 * from every page.
 *
 * The IP disclaimer at the bottom is deliberate: PokéBoost is an independent
 * retailer and needs to say so, since the products it sells carry someone
 * else's trade marks.
 */
export function SiteFooter() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const year = new Date().getFullYear();

  // The home page ends with its own newsletter section, so the footer band
  // would sit directly beneath a near-identical block. Show it everywhere else.
  const showNewsletter = pathname !== PATHS.home;

  return (
    <footer className="border-edge bg-slab-sunk border-t">
      {/* Newsletter band */}
      {showNewsletter && (
        <div className="border-edge border-b">
          <Container className="grid gap-6 py-10 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-12 md:py-12">
            <div>
              <h2 className="text-display-m text-bone">{t('footer.newsletterHeading')}</h2>
              <p className="text-body-s text-mute mt-2 max-w-md">{t('footer.newsletterBody')}</p>
            </div>
            <NewsletterForm />
          </Container>
        </div>
      )}

      {/* Columns */}
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
        <div>
          {/* The footer has room the header does not, so the lockup runs larger. */}
          <Logo className="h-20" />
          <p className="text-body-s text-mute mt-4 max-w-xs">{t('footer.blurb')}</p>

          <div className="mt-5 flex items-center gap-2">
            <a
              href={site.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="border-edge text-mute duration-quick hover:border-edge-strong hover:text-bone grid h-9 w-9 place-items-center rounded-sm border transition-colors"
            >
              <Icon name="instagram" className="h-[18px] w-[18px]" />
              <span className="sr-only">
                {t('actions.followInstagram')} ({t('common.opensInNewTab')})
              </span>
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="border-edge text-mute duration-quick hover:border-edge-strong hover:text-bone grid h-9 w-9 place-items-center rounded-sm border transition-colors"
            >
              <Icon name="mail" className="h-[18px] w-[18px]" />
              <span className="sr-only">{site.contact.email}</span>
            </a>
          </div>
        </div>

        <nav aria-labelledby="footer-shop">
          <h2 id="footer-shop" className="text-mono-s text-mute mb-4 font-mono uppercase">
            {t('footer.shopHeading')}
          </h2>
          <ul className="space-y-2.5">
            {sortedCategories.map((category) => (
              <li key={category.slug}>
                <Link
                  to={PATHS.category(category.slug)}
                  className="text-body-s text-bone duration-quick hover:text-accent transition-colors"
                >
                  {t(`categories.${category.slug}`)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to={PATHS.shop}
                className="text-body-s text-bone duration-quick hover:text-accent transition-colors"
              >
                {t('common.viewAll')}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-company">
          <h2 id="footer-company" className="text-mono-s text-mute mb-4 font-mono uppercase">
            {t('footer.companyHeading')}
          </h2>
          <ul className="space-y-2.5">
            {[
              { to: PATHS.about, label: t('nav.about') },
              { to: PATHS.whereToBuy, label: t('nav.whereToBuy') },
              { to: PATHS.contact, label: t('nav.contact') },
              { to: PATHS.faq, label: t('nav.faq') },
            ].map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-body-s text-bone duration-quick hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* The outbound seam again — a buyer should never be more than one click away. */}
          <ul className="border-edge mt-5 space-y-2.5 border-t pt-5">
            <li>
              <a
                href={site.storefronts.cardmarket.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-body-s text-bone duration-quick hover:text-accent inline-flex items-center gap-1.5 transition-colors"
              >
                {site.storefronts.cardmarket.name}
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                <span className="sr-only">({t('common.opensInNewTab')})</span>
              </a>
            </li>
            <li>
              <a
                href={site.storefronts.ricardo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-body-s text-bone duration-quick hover:text-accent inline-flex items-center gap-1.5 transition-colors"
              >
                {site.storefronts.ricardo.name}
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                <span className="sr-only">({t('common.opensInNewTab')})</span>
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-legal">
          <h2 id="footer-legal" className="text-mono-s text-mute mb-4 font-mono uppercase">
            {t('footer.legalHeading')}
          </h2>
          <ul className="space-y-2.5">
            {[
              { to: PATHS.legal.impressum, label: t('legal.impressum') },
              { to: PATHS.legal.privacy, label: t('legal.privacy') },
              { to: PATHS.legal.terms, label: t('legal.terms') },
              { to: PATHS.legal.shipping, label: t('legal.shipping') },
            ].map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-body-s text-bone duration-quick hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      {/* Trust row */}
      <div className="border-edge border-t">
        <Container className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5">
          {site.trust.map((item) => (
            <span
              key={item.id}
              className="text-mono-s text-mute flex items-center gap-2 font-mono uppercase"
            >
              <Icon name="check" className="text-accent h-3.5 w-3.5" strokeWidth={2} />
              {item.label}
            </span>
          ))}
        </Container>
      </div>

      {/* Base row */}
      <div className="border-edge border-t">
        <Container className="flex flex-col items-center justify-between gap-4 py-5 md:flex-row">
          <p className="text-mono-s text-faint text-center font-mono uppercase md:text-left">
            © {year} {site.name}. {t('footer.rights')}
          </p>
          <LanguageSwitcher variant="inline" />
        </Container>

        <Container className="pb-6">
          <p className="text-body-s text-faint max-w-3xl">{t('footer.disclaimer')}</p>
        </Container>
      </div>
    </footer>
  );
}
