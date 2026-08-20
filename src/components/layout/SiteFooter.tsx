import { Link } from 'react-router-dom';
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
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-edge bg-slab-sunk">
      {/* Newsletter band */}
      <div className="border-b border-edge">
        <Container className="grid gap-6 py-10 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-12 md:py-12">
          <div>
            <h2 className="text-display-m text-bone">{t('footer.newsletterHeading')}</h2>
            <p className="mt-2 max-w-md text-body-s text-mute">{t('footer.newsletterBody')}</p>
          </div>
          <NewsletterForm />
        </Container>
      </div>

      {/* Columns */}
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-body-s text-mute">{t('footer.blurb')}</p>

          <div className="mt-5 flex items-center gap-2">
            <a
              href={site.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-9 w-9 place-items-center rounded-sm border border-edge text-mute transition-colors duration-quick hover:border-edge-strong hover:text-bone"
            >
              <Icon name="instagram" className="h-[18px] w-[18px]" />
              <span className="sr-only">
                {t('actions.followInstagram')} ({t('common.opensInNewTab')})
              </span>
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="grid h-9 w-9 place-items-center rounded-sm border border-edge text-mute transition-colors duration-quick hover:border-edge-strong hover:text-bone"
            >
              <Icon name="mail" className="h-[18px] w-[18px]" />
              <span className="sr-only">{site.contact.email}</span>
            </a>
          </div>
        </div>

        <nav aria-labelledby="footer-shop">
          <h2 id="footer-shop" className="mb-4 font-mono text-mono-s uppercase text-mute">
            {t('footer.shopHeading')}
          </h2>
          <ul className="space-y-2.5">
            {sortedCategories.map((category) => (
              <li key={category.slug}>
                <Link
                  to={PATHS.category(category.slug)}
                  className="text-body-s text-bone transition-colors duration-quick hover:text-accent"
                >
                  {t(`categories.${category.slug}`)}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to={PATHS.shop}
                className="text-body-s text-bone transition-colors duration-quick hover:text-accent"
              >
                {t('common.viewAll')}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-company">
          <h2 id="footer-company" className="mb-4 font-mono text-mono-s uppercase text-mute">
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
                  className="text-body-s text-bone transition-colors duration-quick hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* The outbound seam again — a buyer should never be more than one click away. */}
          <ul className="mt-5 space-y-2.5 border-t border-edge pt-5">
            <li>
              <a
                href={site.storefronts.cardmarket.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-body-s text-bone transition-colors duration-quick hover:text-accent"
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
                className="inline-flex items-center gap-1.5 text-body-s text-bone transition-colors duration-quick hover:text-accent"
              >
                {site.storefronts.ricardo.name}
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                <span className="sr-only">({t('common.opensInNewTab')})</span>
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-legal">
          <h2 id="footer-legal" className="mb-4 font-mono text-mono-s uppercase text-mute">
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
                  className="text-body-s text-bone transition-colors duration-quick hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      {/* Trust row */}
      <div className="border-t border-edge">
        <Container className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5">
          {site.trust.map((item) => (
            <span
              key={item.id}
              className="flex items-center gap-2 font-mono text-mono-s uppercase text-mute"
            >
              <Icon name="check" className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
              {item.label}
            </span>
          ))}
        </Container>
      </div>

      {/* Base row */}
      <div className="border-t border-edge">
        <Container className="flex flex-col items-center justify-between gap-4 py-5 md:flex-row">
          <p className="text-center font-mono text-mono-s uppercase text-faint md:text-left">
            © {year} {site.name}. {t('footer.rights')}
          </p>
          <LanguageSwitcher variant="inline" />
        </Container>

        <Container className="pb-6">
          <p className="max-w-3xl text-body-s text-faint">{t('footer.disclaimer')}</p>
        </Container>
      </div>
    </footer>
  );
}
