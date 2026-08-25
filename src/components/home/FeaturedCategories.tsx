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
 * Twelve columns × three rows at lg, tiling exactly with no gaps:
 *
 *   ┌───────────────────┬─────────┬─────────┐
 *   │                   │  ETBs   │         │
 *   │     DISPLAYS      ├─────────┤ GRADED  │  displays: 6 cols × 2 rows
 *   │     (6 × 2)       │BOOSTERS │ (3 × 3) │  graded:   3 cols × 3 rows
 *   ├─────────┬─────────┴─────────┤         │
 *   │ SINGLES │    ACCESSORIES    │         │
 *   └─────────┴───────────────────┴─────────┘
 *
 *   row 1: 6 + 3 + 3 = 12    row 2: (6) + 3 + (3) = 12
 *   row 3: 3 + 6 + (3) = 12
 *
 * Three distinct tile sizes, every cell filled. Tile heights come from the
 * grid track rather than each image's aspect ratio, so ImageSlot runs in
 * `fill` mode and crops — which is why the manifest asks for images with the
 * subject centred.
 *
 * Below lg it degrades to two columns with the hero tile full width: the same
 * hierarchy without the fragile spans.
 */

const SPANS: Record<string, string> = {
  displays: 'col-span-2 lg:col-span-6 lg:row-span-2 lg:col-start-1 lg:row-start-1',
  etbs: 'lg:col-span-3 lg:col-start-7 lg:row-start-1',
  boosters: 'lg:col-span-3 lg:col-start-7 lg:row-start-2',
  singles: 'lg:col-span-3 lg:col-start-1 lg:row-start-3',
  accessories: 'lg:col-span-6 lg:col-start-4 lg:row-start-3',
  graded: 'lg:col-span-3 lg:row-span-3 lg:col-start-10 lg:row-start-1',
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
      <ul className="grid grid-cols-2 gap-3 lg:auto-rows-[13rem] lg:grid-cols-12 lg:grid-rows-3 lg:gap-4">
        {sortedCategories.map((category, index) => {
          const isHero = category.slug === 'displays';

          return (
            <li key={category.slug} className={cn('min-h-44', SPANS[category.slug])}>
              <Reveal index={index} className="h-full">
                <Spotlight className="h-full rounded-lg">
                  <Link
                    to={PATHS.category(category.slug)}
                    className="group focus-ring-slab border-edge relative block h-full overflow-hidden rounded-lg border"
                  >
                    <ImageSlot
                      {...slot(category.tileImageSlot)}
                      fill
                      decorative
                      sizes={
                        isHero ? '(max-width: 1024px) 100vw, 46vw' : '(max-width: 640px) 50vw, 25vw'
                      }
                      className="duration-slow ease-out-soft border-0 transition-transform group-hover:scale-[1.04]"
                    />

                    {/* Scrim: guarantees the label stays legible over any photo. */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,13,18,0.94)_0%,rgba(11,13,18,0.4)_45%,transparent_78%)]"
                    />

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <h3 className={cn('text-bone', isHero ? 'text-display-m' : 'text-title')}>
                          {t(`categories.${category.slug}`)}
                        </h3>
                        {isHero && (
                          <p className="text-body-s text-mute mt-1.5 max-w-sm">
                            {t(`categoryCopy.${category.slug}.blurb`)}
                          </p>
                        )}
                      </div>
                      <Icon
                        name="arrow-up-right"
                        className="text-mute duration-quick group-hover:text-accent h-5 w-5 shrink-0 transition-[color,transform] group-hover:-translate-y-0.5"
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
