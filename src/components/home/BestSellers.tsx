import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { Pill } from '@/components/ui/Pill';
import { Icon } from '@/components/ui/Icon';
import { localiseProductName } from '@/lib/copy';
import { formatPrice } from '@/lib/format';
import { savingsPercent } from '@/lib/catalogue';
import { slot } from '@/data/imageManifest';
import { bestSellers } from '@/data/products';
import { PATHS } from '@/routes/paths';
import { AVAILABILITY_TONE } from '@/lib/availability';

/**
 * Best sellers — a ranked list, not a second rail.
 *
 * The brief asked for "different visual weight from section 4 so the page does
 * not read as repeated modules", and this is where that is earned. Two
 * identical scroll-snap rails a few hundred pixels apart is the flaw both
 * reference sites have.
 *
 * A numbered list also carries information a rail cannot: rank. It renders as a
 * proper <ol>, so the ordering is real to a screen reader rather than being
 * implied by a decorative number, and it costs one image per row instead of a
 * full card grid.
 */
export function BestSellers() {
  const { t } = useTranslation();

  if (bestSellers.length === 0) return null;

  return (
    <Section
      id="best-sellers"
      eyebrow={t('home.bestSellers.eyebrow')}
      title={t('home.bestSellers.title')}
      lede={t('home.bestSellers.lede')}
      action={
        <Button to={PATHS.shop} variant="ghost">
          {t('common.viewAll')}
        </Button>
      }
    >
      <ol className="divide-edge border-edge divide-y border-y">
        {bestSellers.map((product, index) => {
          const savings = savingsPercent(product);

          return (
            <li key={product.id}>
              <Reveal index={index}>
                <Link
                  to={PATHS.product(product.slug)}
                  className="group focus-ring-slab flex items-center gap-4 py-4 sm:gap-6"
                >
                  {/* Rank — the information a rail cannot express. */}
                  <span
                    aria-hidden="true"
                    className="text-mono-m text-accent w-7 shrink-0 font-mono tabular-nums sm:w-9"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <ImageSlot
                    {...slot(product.imageSlots[0])}
                    decorative
                    ratio="1/1"
                    sizes="80px"
                    className="w-14 shrink-0 rounded-sm sm:w-16"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="text-title text-bone duration-quick group-hover:text-accent truncate transition-colors">
                      {localiseProductName(t, product)}
                    </h3>
                    <p className="text-mono-s text-mute mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono uppercase">
                      {product.setCode && <span>{product.setCode}</span>}
                      {product.language && (
                        <>
                          <span aria-hidden="true" className="text-faint">
                            ·
                          </span>
                          <span>{product.language}</span>
                        </>
                      )}
                      <span aria-hidden="true" className="text-faint">
                        ·
                      </span>
                      <span>{t(`categories.${product.category}`)}</span>
                    </p>
                  </div>

                  <div className="hidden shrink-0 sm:block">
                    <Pill tone={AVAILABILITY_TONE[product.availability]}>
                      {t(`availability.${product.availability}`)}
                    </Pill>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-price text-bone font-mono">
                      {formatPrice(product.priceCHF)}
                    </p>
                    {savings !== null && (
                      <p className="text-mono-s text-hot mt-0.5 font-mono uppercase">
                        {t('common.save', { percent: savings })}
                      </p>
                    )}
                  </div>

                  <Icon
                    name="chevron-right"
                    className="text-faint duration-quick group-hover:text-accent hidden h-4 w-4 shrink-0 transition-[color,transform] group-hover:translate-x-0.5 md:block"
                  />
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
