import { useTranslation } from 'react-i18next';
import { Navigate, useParams } from 'react-router-dom';

import { Seo } from '@/components/seo/Seo';
import { Container } from '@/components/ui/Container';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { breadcrumbJsonLd } from '@/lib/breadcrumbs';
import { CatalogueView } from '@/components/catalogue/CatalogueView';
import { useProducts } from '@/hooks/useProducts';
import { getCategory, isCategorySlug } from '@/data/categories';
import { slot } from '@/data/imageManifest';
import { PATHS } from '@/routes/paths';

/**
 * /shop/:category — category landing page.
 *
 * Same filter and grid system as /shop, pre-scoped and with the category
 * filter hidden, since it is fixed by the URL and cannot be escaped from here.
 * An unknown slug redirects to /shop rather than rendering a 404 — a mistyped
 * category is a navigation slip, not a missing page.
 */
export default function CategoryPage() {
  const { t } = useTranslation();
  const { category: slugParam } = useParams();

  const isValid = slugParam !== undefined && isCategorySlug(slugParam);
  const category = isValid ? getCategory(slugParam) : undefined;

  // Hooks must run unconditionally, so this comes before the early return.
  const catalogue = useProducts({ lockedCategory: category?.slug });

  if (!category) return <Navigate to={PATHS.shop} replace />;

  const name = t(`categories.${category.slug}`);
  const description = t(`categoryCopy.${category.slug}.description`);
  const crumbs = [
    { label: t('nav.home'), to: PATHS.home },
    { label: t('nav.shop'), to: PATHS.shop },
    { label: name },
  ];

  return (
    <>
      <Seo
        title={name}
        description={description}
        path={PATHS.category(category.slug)}
        jsonLd={breadcrumbJsonLd(crumbs)}
      />

      {/* Hero band */}
      <section className="border-edge bg-slab-sunk relative overflow-hidden border-b">
        <ImageSlot
          {...slot(category.heroImageSlot)}
          fill
          decorative
          priority
          sizes="100vw"
          className="border-0 opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-ink)_10%,rgba(11,13,18,0.6)_60%,transparent_100%)]"
        />
        <Container className="relative z-1 py-12 md:py-16">
          <Breadcrumbs items={crumbs} className="mb-5" />
          <h1 className="text-display-l text-bone max-w-2xl">{name}</h1>
          <p className="text-body text-mute mt-4 max-w-xl">{description}</p>
        </Container>
      </section>

      <Container className="py-10 md:py-14">
        <CatalogueView catalogue={catalogue} hideCategories />
      </Container>
    </>
  );
}
