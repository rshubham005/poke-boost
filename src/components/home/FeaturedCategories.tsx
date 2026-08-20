import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { Section } from '@/components/ui/Section';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { Spotlight } from '@/components/reactbits';
import { slot } from '@/data/imageManifest';
import { sortedCategories } from '@/data/categories';
import { PATHS } from '@/routes/paths';

/**
 * Featured categories — asymmetric grid, deliberately not a plain 3×2.
 *
 * Twelve-column layout at lg:
 *
 *   ┌──────────────┬─────┬─────┐
 *   │ DISPLAYS     │ ETB │ GRA │   displays spans 2 rows (7 cols)
 *   │ 16/9         ├─────┤ DED │   graded spans 2 rows (3 cols, 4/5)
 *   ├───────┬──────┤ BST │     │
 *   │ SING  │ ACC  │     │     │
 *   └───────┴──────┴─────┴─────┘
 *
 * Below lg it degrades to a two-column grid with the hero tile full width,
 * which keeps the visual hierarchy without the fragile spans.
 */

const SPANS: Record<string, string> = {
  displays: 'lg:col-span-6 lg:row-span-2',
  etbs: 'lg:col-span-3',
  boosters: 'lg:col-span-3',
  singles: 'lg:col-span-3',
  accessories: 'lg:col-span-3',
  graded: 'lg:col-span-3 lg:row-span-2 lg:col-start-10 lg:row-start-1',
};

export function FeaturedCategories() {
  const { t } = useTranslation();

  return (
    <Section
      id="categories"
      eyebrow={t('home.categories.eyebrow')}
      title={t('home.categories.title')}
      lede={t('home.categories.lede')}
    >
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-4">
        {sortedCategories.map((category, index) => {
          const isHero = category.slug === 'displays';
          const isTall = category.slug === 'graded';

          return (
            <li
              key={category.slug}
              className={cn(
                index === 0 && 'col-span-2 lg:col-span-6',
                SPANS[category.slug],
              )}
            >
              <Reveal index={index}>
                <Spotlight className="h-full rounded-lg">
                  <Link
                    to={PATHS.category(category.slug)}
                    className="group relative block h-full overflow-hidden rounded-lg border border-edge focus-ring-slab"
                  >
                    <ImageSlot
                      {...slot(category.tileImageSlot)}
                      decorative
                      sizes={
                        isHero
                          ? '(max-width: 1024px) 100vw, 46vw'
                          : '(max-width: 640px) 50vw, 23vw'
                      }
                      className={cn(
                        'border-0 transition-transform duration-slow ease-out-soft group-hover:scale-[1.04]',
                        isHero && 'lg:h-full',
                        isTall && 'lg:h-full',
                      )}
                      imageClassName="h-full"
                    />

                    {/* Scrim: guarantees the label stays legible over any photo. */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,13,18,0.92)_0%,rgba(11,13,18,0.35)_45%,transparent_75%)]"
                    />

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <h3
                          className={cn(
                            'text-bone',
                            isHero ? 'text-display-m' : 'text-title',
                          )}
                        >
                          {t(`categories.${category.slug}`)}
                        </h3>
                        {isHero && (
                          <p className="mt-1.5 max-w-sm text-body-s text-mute">{category.blurb}</p>
                        )}
                      </div>
                      <Icon
                        name="arrow-up-right"
                        className="h-5 w-5 shrink-0 text-mute transition-[color,transform] duration-quick group-hover:-translate-y-0.5 group-hover:text-accent"
                      />
                    </div>
                  </Link>
                </Spotlight>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
