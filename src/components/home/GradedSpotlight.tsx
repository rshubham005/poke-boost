import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { Pill } from '@/components/ui/Pill';
import { formatPrice } from '@/lib/format';
import { slot } from '@/data/imageManifest';
import { gradedSpotlight } from '@/data/products';
import { PATHS } from '@/routes/paths';
import { AVAILABILITY_TONE } from '@/components/product/ProductCard';

/**
 * GRADED SPOTLIGHT — the signature section.
 *
 * This is one of exactly two places the holo gradient appears (the other is the
 * product-card hover sheen). Here the sheen runs continuously via
 * `.holo-sheen-idle` rather than waiting for hover, because these slabs are the
 * thing the section exists to show off.
 *
 * Slabs render at roughly twice the rail card size, on the darkest surface on
 * the site (--color-slab-sunk), with the full mono metadata block: grader,
 * grade, cert number, set code. Publishing the cert up front rather than on
 * request is the actual trust argument — the copy says so and the layout backs
 * it up by giving the number its own line.
 */
export function GradedSpotlight() {
  const { t } = useTranslation();

  if (gradedSpotlight.length === 0) return null;

  return (
    <section
      aria-labelledby="graded-spotlight-heading"
      className="border-y border-edge bg-slab-sunk py-section"
    >
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-14">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-mono-s uppercase text-accent">
              {t('home.graded.eyebrow')}
            </p>
            <h2 id="graded-spotlight-heading" className="text-display-l text-bone">
              {t('home.graded.title')}
            </h2>
            <p className="mt-4 text-body text-mute">{t('home.graded.lede')}</p>
          </div>
          <Button to={PATHS.category('graded')} variant="ghost" className="shrink-0">
            {t('actions.seeAllGraded')}
          </Button>
        </div>

        <ul className="scrollbar-none -mx-gutter flex snap-x snap-mandatory gap-4 overflow-x-auto px-gutter pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {gradedSpotlight.map((product, index) => (
            <li key={product.id} className="w-[17rem] shrink-0 snap-start md:w-auto">
              <Reveal index={index}>
                <article className="group flex h-full flex-col rounded-slab border border-edge-strong bg-slab shadow-slab">
                  {/* Slab label header — larger and louder than on a grid card. */}
                  <div className="flex h-10 items-center justify-between gap-2 rounded-t-slab border-b border-edge bg-slab-sunk px-3.5">
                    <span className="font-mono text-mono-s uppercase text-mute">
                      {product.setCode}
                      <span aria-hidden="true" className="mx-1.5 text-faint">
                        ·
                      </span>
                      {product.language}
                    </span>
                    <span className="font-mono text-mono-m uppercase text-accent">
                      {product.grading?.company} {product.grading?.grade}
                    </span>
                  </div>

                  {/* The holo runs idle here, not on hover. */}
                  <div className="holo-sheen-idle relative">
                    <ImageSlot
                      {...slot(product.imageSlots[0])}
                      sizes="(max-width: 768px) 70vw, (max-width: 1024px) 45vw, 300px"
                      className="border-0"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-2.5 p-4">
                    <h3 className="line-clamp-2 text-title text-bone">
                      <Link
                        to={PATHS.product(product.slug)}
                        className="focus-ring-slab after:absolute after:inset-0 after:content-['']"
                      >
                        {product.name}
                      </Link>
                    </h3>

                    {/* Cert number gets its own line — it is the trust artefact. */}
                    {product.grading?.certNumber && (
                      <dl className="flex items-baseline gap-2">
                        <dt className="font-mono text-mono-s uppercase text-faint">
                          {t('home.graded.cert')}
                        </dt>
                        <dd className="font-mono text-mono-m text-mute">
                          {product.grading.certNumber}
                        </dd>
                      </dl>
                    )}

                    <div className="mt-auto flex items-baseline justify-between gap-3 pt-1">
                      <span className="font-mono text-price text-bone">
                        {formatPrice(product.priceCHF)}
                      </span>
                      <Pill tone={AVAILABILITY_TONE[product.availability]}>
                        {t(`availability.${product.availability}`)}
                      </Pill>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-2xl font-mono text-mono-s uppercase text-faint">
          {t('home.graded.footnote')}
        </p>
      </Container>
    </section>
  );
}
