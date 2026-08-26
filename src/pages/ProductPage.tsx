import { useTranslation } from 'react-i18next';
import { Link, Navigate, useParams } from 'react-router-dom';

import { Seo } from '@/components/seo/Seo';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { Tabs } from '@/components/ui/Tabs';
import { Markdown } from '@/components/ui/Markdown';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { breadcrumbJsonLd } from '@/lib/breadcrumbs';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductRail } from '@/components/product/ProductRail';
import { AVAILABILITY_TONE } from '@/lib/availability';

import { formatPrice, plainText, truncate } from '@/lib/format';
import { localiseProduct } from '@/lib/copy';
import { relatedProducts, savingsPercent } from '@/lib/catalogue';
import { getProductBySlug, products, type Product } from '@/data/products';
import { getCategory } from '@/data/categories';
import { site } from '@/data/site';
import { PATHS } from '@/routes/paths';

/**
 * /product/:slug — product detail.
 *
 * Two columns on desktop: gallery left, the buying decision right. There is no
 * add-to-cart, so the right column's job is to get someone to a marketplace
 * with enough information to commit — hence the mono metadata row, the price
 * with compare-at, the availability pill and two stacked outbound CTAs.
 *
 * Either CTA disappears entirely when its URL is absent, rather than rendering
 * disabled: a dead button on the one action the page exists for is worse than
 * no button.
 */

/**
 * Schema.org itemCondition.
 *
 * This used to be hardcoded to NewCondition. The client corrected in review
 * that the shop also sells second-hand, and sealed product from out-of-print
 * sets can only be secondary market — so declaring everything "new" was a false
 * claim in structured data, which is the worst place to make one.
 *
 * Sealed categories are new; singles and graded slabs have been out of a pack
 * and handled, which is what UsedCondition means in schema.org terms regardless
 * of how pristine the grade is.
 */
const SEALED_CATEGORIES = new Set(['displays', 'etbs', 'boosters', 'accessories']);

const SCHEMA_CONDITION = (product: Product): string =>
  SEALED_CATEGORIES.has(product.category)
    ? 'https://schema.org/NewCondition'
    : 'https://schema.org/UsedCondition';

/** Schema.org availability for the JSON-LD block. */
const SCHEMA_AVAILABILITY: Record<string, string> = {
  'in-stock': 'https://schema.org/InStock',
  'low-stock': 'https://schema.org/LimitedAvailability',
  'sold-out': 'https://schema.org/SoldOut',
  'pre-order': 'https://schema.org/PreOrder',
  restocking: 'https://schema.org/BackOrder',
};

export default function ProductPage() {
  const { t } = useTranslation();
  const { slug } = useParams();

  const product = slug ? getProductBySlug(slug) : undefined;
  if (!product) return <Navigate to={PATHS.shop} replace />;

  const category = getCategory(product.category);
  const savings = savingsPercent(product);
  const related = relatedProducts(products, product, 8);
  const path = PATHS.product(product.slug);

  // Localised product copy — the English in src/data/products.ts is the source
  // of record, the translations live in the locale files. See lib/copy.ts.
  const copy = localiseProduct(t, product);

  const crumbs = [
    { label: t('nav.home'), to: PATHS.home },
    { label: t('nav.shop'), to: PATHS.shop },
    ...(category
      ? [{ label: t(`categories.${category.slug}`), to: PATHS.category(category.slug) }]
      : []),
    { label: copy.name },
  ];

  // Ricardo is the only storefront, and `ricardoUrl` is required on every
  // product, so this is always present — but a bad data edit should degrade to
  // an Offer without a url rather than to "undefined" in the JSON-LD.
  const offerUrl = product.ricardoUrl || undefined;

  const productJsonLd = {
    '@type': 'Product',
    name: copy.name,
    description: plainText(copy.description),
    sku: product.id,
    category: category ? t(`categories.${category.slug}`) : undefined,
    ...(product.setName ? { isPartOf: product.setName } : {}),
    ...(product.language ? { inLanguage: product.language } : {}),
    image: product.imageSlots.map((id) => `${site.url}/images/${id}.webp`),
    brand: { '@type': 'Brand', name: site.name },
    offers: {
      '@type': 'Offer',
      price: product.priceCHF.toFixed(2),
      priceCurrency: site.locale.currency,
      availability: SCHEMA_AVAILABILITY[product.availability],
      itemCondition: SCHEMA_CONDITION(product),
      seller: { '@type': 'Organization', name: site.name },
      ...(offerUrl ? { url: offerUrl } : {}),
      areaServed: { '@type': 'Country', name: 'Switzerland' },
    },
  };

  /** Pre-fills the contact form with this product. */
  const enquiryHref = `${PATHS.contact}?subject=product&product=${encodeURIComponent(copy.name)}`;

  return (
    <>
      <Seo
        title={copy.name}
        description={truncate(plainText(copy.shortDescription), 158)}
        path={path}
        type="product"
        // Slot id, not a path: Seo falls back when a product has no photo yet.
        ogImage={product.imageSlots[0]}
        jsonLd={[productJsonLd, breadcrumbJsonLd(crumbs)]}
      />

      <Container className="py-8 md:py-12">
        <Breadcrumbs items={crumbs} className="mb-7" />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          {/* ---- Gallery ---- */}
          <ProductGallery imageSlots={product.imageSlots} productName={copy.name} />

          {/* ---- Buying column ---- */}
          <div>
            {product.setName && (
              <p className="text-mono-s text-accent mb-3 font-mono uppercase">{product.setName}</p>
            )}

            <h1 className="text-display-m text-bone">{copy.name}</h1>

            {/* Mono metadata row — the identifiers collectors read as data. */}
            <dl className="border-edge mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y py-3">
              {product.setCode && (
                <div className="flex items-baseline gap-2">
                  <dt className="text-mono-s text-faint font-mono uppercase">
                    {t('product.setCode')}
                  </dt>
                  <dd className="text-mono-m text-bone font-mono uppercase">{product.setCode}</dd>
                </div>
              )}
              {product.language && (
                <div className="flex items-baseline gap-2">
                  <dt className="text-mono-s text-faint font-mono uppercase">
                    {t('product.language')}
                  </dt>
                  <dd className="text-mono-m text-bone font-mono uppercase">{product.language}</dd>
                </div>
              )}
              {product.grading && (
                <div className="flex items-baseline gap-2">
                  <dt className="text-mono-s text-faint font-mono uppercase">
                    {t('product.grade')}
                  </dt>
                  <dd className="text-mono-m text-accent font-mono uppercase">
                    {product.grading.company} {product.grading.grade}
                  </dd>
                </div>
              )}
              {product.grading?.certNumber && (
                <div className="flex items-baseline gap-2">
                  <dt className="text-mono-s text-faint font-mono uppercase">
                    {t('product.cert')}
                  </dt>
                  <dd className="text-mono-m text-mute font-mono">{product.grading.certNumber}</dd>
                </div>
              )}
            </dl>

            {/* Price */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className="text-display-m text-bone font-mono">{formatPrice(product.priceCHF)}</p>
              {product.comparePriceCHF && (
                <>
                  <p className="text-mono-m text-faint font-mono line-through">
                    {formatPrice(product.comparePriceCHF)}
                  </p>
                  {savings !== null && <Badge tone="hot">−{savings}%</Badge>}
                </>
              )}
              <Pill tone={AVAILABILITY_TONE[product.availability]} size="md">
                {t(`availability.${product.availability}`)}
              </Pill>
            </div>

            <p className="text-body text-mute mt-5">{copy.shortDescription}</p>

            {/* ---- Outbound CTAs ---- */}
            <div className="mt-8 space-y-3">
              {product.ricardoUrl && (
                <Button href={product.ricardoUrl} size="lg" block>
                  {t('actions.buyOnRicardo')}
                </Button>
              )}

              <p className="text-mono-s text-faint pt-1 text-center font-mono uppercase">
                {t('product.checkoutNote')}
              </p>

              <Link
                to={enquiryHref}
                className="text-body-s text-mute duration-quick hover:text-accent flex items-center justify-center gap-2 rounded-sm py-2 transition-colors"
              >
                <Icon name="mail" className="h-4 w-4" />
                {t('actions.askAboutItem')}
              </Link>
            </div>

            {/* ---- Trust badges ---- */}
            <ul className="border-edge mt-8 grid gap-3 border-t pt-6 sm:grid-cols-3">
              {(['authenticity', 'dispatch', 'packing'] as const).map((key) => (
                <li key={key} className="flex items-start gap-2.5">
                  <Icon
                    name={key === 'authenticity' ? 'shield' : key === 'dispatch' ? 'truck' : 'lock'}
                    className="text-accent mt-0.5 h-4 w-4 shrink-0"
                  />
                  <span className="text-body-s text-mute">{t(`product.trust.${key}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---- Tabbed detail ---- */}
        <div className="mt-14 max-w-3xl">
          <Tabs
            tabs={[
              {
                id: 'description',
                label: t('product.tabs.description'),
                panel: <Markdown source={copy.description} />,
              },
              {
                id: 'specs',
                label: t('product.tabs.specs'),
                panel: copy.specs.length ? (
                  <table className="w-full text-left">
                    <caption className="sr-only">{t('product.tabs.specs')}</caption>
                    <tbody className="divide-edge divide-y">
                      {copy.specs.map(([label, value]: [string, string]) => (
                        <tr key={label}>
                          <th
                            scope="row"
                            className="text-body-s text-mute w-2/5 py-3 pr-4 align-top font-normal"
                          >
                            {label}
                          </th>
                          <td className="text-mono-m text-bone py-3 font-mono">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-body text-mute">{t('product.noSpecs')}</p>
                ),
              },
              {
                id: 'shipping',
                label: t('product.tabs.shipping'),
                panel: (
                  <div className="space-y-4">
                    <Markdown source={t('product.shippingBody')} />
                    <Button to={PATHS.legal.shipping} variant="quiet">
                      {t('legal.shipping')}
                    </Button>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </Container>

      {/* ---- Related ---- */}
      {related.length > 0 && (
        <Section
          id="related"
          title={t('product.related')}
          lede={
            category
              ? t('product.relatedLede', { category: t(`categories.${category.slug}`) })
              : undefined
          }
          divided
        >
          <ProductRail products={related} label={t('product.related')} />
        </Section>
      )}
    </>
  );
}
