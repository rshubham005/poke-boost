import { useTranslation } from 'react-i18next';

import { Seo } from '@/components/seo/Seo';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { breadcrumbJsonLd } from '@/lib/breadcrumbs';
import { CatalogueView } from '@/components/catalogue/CatalogueView';
import { useProducts } from '@/hooks/useProducts';
import { PATHS } from '@/routes/paths';

/**
 * /shop — the full catalogue.
 *
 * All filter state lives in the URL (see useProducts), so a filtered view is
 * shareable. The canonical URL deliberately drops the query string: a filtered
 * shop is the same page to a search engine.
 */
export default function ShopPage() {
  const { t } = useTranslation();
  const catalogue = useProducts();

  const crumbs = [{ label: t('nav.home'), to: PATHS.home }, { label: t('nav.shop') }];

  return (
    <>
      <Seo
        title={t('shop.meta.title')}
        description={t('shop.meta.description')}
        path={PATHS.shop}
        jsonLd={breadcrumbJsonLd(crumbs)}
      />

      <Container className="py-10 md:py-14">
        <Breadcrumbs items={crumbs} className="mb-6" />

        <header className="mb-10 max-w-2xl">
          <p className="text-mono-s text-accent mb-3 font-mono uppercase">{t('shop.eyebrow')}</p>
          <h1 className="text-display-l text-bone">{t('shop.title')}</h1>
          <p className="text-body text-mute mt-4">{t('shop.lede')}</p>
        </header>

        <CatalogueView catalogue={catalogue} />
      </Container>
    </>
  );
}
