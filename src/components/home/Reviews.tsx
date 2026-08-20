import { useTranslation } from 'react-i18next';

import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { formatMonthYear } from '@/lib/format';
import { reviews, averageRating, reviewCount } from '@/data/reviews';

/**
 * Reviews — masonry, not a carousel.
 *
 * A carousel hides most of the evidence behind an interaction; a masonry shows
 * all of it at once, which is what social proof is for. It also has no
 * autoplay, no timers and no pause-on-hover requirement, so it is accessible by
 * default rather than by effort.
 *
 * Uses CSS columns rather than a JS masonry library: content flows top to
 * bottom in each column, which for reviews is fine — there is no meaningful
 * reading order across testimonials.
 *
 * Ratings render as stars plus a mono numeral, because a screen reader gets
 * "4.8 out of 5" from the text while sighted users scan the stars.
 */

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((value) => (
        <Icon
          key={value}
          name="star"
          filled={value <= rating}
          className={value <= rating ? 'h-3.5 w-3.5 text-accent' : 'h-3.5 w-3.5 text-edge-strong'}
        />
      ))}
    </span>
  );
}

export function Reviews() {
  const { t } = useTranslation();

  return (
    <Section
      id="reviews"
      eyebrow={t('home.reviews.eyebrow')}
      title={t('home.reviews.title')}
      lede={t('home.reviews.lede')}
      action={
        <p className="flex items-center gap-3">
          <Stars rating={Math.round(averageRating)} />
          <span className="font-mono text-mono-m text-bone">
            {averageRating.toFixed(1)}
            <span className="text-faint"> / 5</span>
          </span>
          <span className="font-mono text-mono-s uppercase text-mute">
            {t('home.reviews.count', { count: reviewCount })}
          </span>
        </p>
      }
    >
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {reviews.map((review, index) => (
          <li key={review.id} className="mb-4 break-inside-avoid">
            <Reveal index={index}>
              <figure className="rounded-lg border border-edge bg-slab p-5">
                <div className="flex items-center justify-between gap-3">
                  <Stars rating={review.rating} />
                  <span className="font-mono text-mono-s uppercase text-faint">
                    {review.source}
                  </span>
                </div>

                <blockquote className="mt-4 text-body-s text-bone">{review.body}</blockquote>

                <figcaption className="mt-4 border-t border-edge pt-3">
                  <span className="sr-only">{t('home.reviews.ratedBy', { rating: review.rating })} </span>
                  <span className="text-body-s text-bone">{review.author}</span>
                  <span className="mt-0.5 block font-mono text-mono-s uppercase text-mute">
                    {review.location && `${review.location} · `}
                    {formatMonthYear(review.date)}
                  </span>
                  {review.product && (
                    <span className="mt-1.5 block truncate font-mono text-mono-s uppercase text-faint">
                      {review.product}
                    </span>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
