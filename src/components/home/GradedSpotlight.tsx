import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { Pill } from '@/components/ui/Pill';
import { localiseProductName } from '@/lib/copy';
import { formatPrice } from '@/lib/format';
import { slot } from '@/data/imageManifest';
import { gradedSpotlight } from '@/data/products';
import { PATHS } from '@/routes/paths';
import { AVAILABILITY_TONE } from '@/lib/availability';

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
      className="border-edge bg-slab-sunk py-section border-y"
    >
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-14">
          <div className="max-w-2xl">
            <p className="text-mono-s text-accent mb-3 font-mono uppercase">
              {t('home.graded.eyebrow')}
            </p>
            <h2 id="graded-spotlight-heading" className="text-display-l text-bone">
              {t('home.graded.title')}
            </h2>
            <p className="text-body text-mute mt-4">{t('home.graded.lede')}</p>
          </div>
          <Button to={PATHS.category('graded')} variant="ghost" className="shrink-0">
            {t('actions.seeAllGraded')}
          </Button>
        </div>

        <ul className="-mx-gutter px-gutter flex snap-x snap-mandatory scrollbar-none gap-4 overflow-x-auto pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {gradedSpotlight.map((product, index) => (
            <li key={product.id} className="w-[17rem] shrink-0 snap-start md:w-auto">
              <Reveal index={index}>
                <article className="group rounded-slab border-edge-strong bg-slab shadow-card flex h-full flex-col border">
                  {/* Slab label header — larger and louder than on a grid card. */}
                  <div className="rounded-t-slab border-edge bg-slab-sunk flex h-10 items-center justify-between gap-2 border-b px-3.5">
                    <span className="text-mono-s text-mute font-mono uppercase">
                      {product.setCode}
                      <span aria-hidden="true" className="text-faint mx-1.5">
                        ·
                      </span>
                      {product.language}
                    </span>
                    <span className="text-mono-m text-accent font-mono uppercase">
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
                    <h3 className="text-title text-bone line-clamp-2">
                      <Link
                        to={PATHS.product(product.slug)}
                        className="focus-ring-slab after:absolute after:inset-0 after:content-['']"
                      >
                        {localiseProductName(t, product)}
                      </Link>
                    </h3>

                    {/* Cert number gets its own line — it is the trust artefact. */}
                    {product.grading?.certNumber && (
                      <dl className="flex items-baseline gap-2">
                        <dt className="text-mono-s text-faint font-mono uppercase">
                          {t('home.graded.cert')}
                        </dt>
                        <dd className="text-mono-m text-mute font-mono">
                          {product.grading.certNumber}
                        </dd>
                      </dl>
                    )}

                    <div className="mt-auto flex items-baseline justify-between gap-3 pt-1">
                      <span className="text-price text-bone font-mono">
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

        <p className="text-mono-s text-faint mt-8 max-w-2xl font-mono uppercase">
          {t('home.graded.footnote')}
        </p>
      </Container>
    </section>
  );
}
