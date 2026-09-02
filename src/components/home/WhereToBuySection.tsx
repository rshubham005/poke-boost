import { useTranslation } from 'react-i18next';

import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { slot } from '@/data/imageManifest';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { channels } from '@/data/site';
import { PATHS } from '@/routes/paths';

/**
 * Where to buy — the section that carries the site's commercial job.
 *
 * There is no cart here, so this is the conversion point: two large cards, one
 * per outbound channel, each with a logo slot, a line on what to expect and an
 * outbound CTA. Given real weight (large cards, own surface) rather than being
 * treated as a footnote.
 *
 * The two CTAs are deliberately NOT equal any more. They used to be — two gold
 * buttons side by side, on the reasoning that neither marketplace was the
 * recommended one. That reasoning died with Cardmarket: Ricardo is now the only
 * place a payment can happen, and Instagram is discovery. Styling them the same
 * would imply you can buy on Instagram, which you cannot. So the storefront gets
 * the primary button and everything else gets the quiet one — driven off
 * `channel.kind`, not off the name.
 */
export function WhereToBuySection() {
  const { t } = useTranslation();

  return (
    <Section
      id="where-to-buy"
      eyebrow={t('home.whereToBuy.eyebrow')}
      title={t('home.whereToBuy.title')}
      lede={t('home.whereToBuy.lede')}
      surface="slab"
      divided
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {channels.map((channel, index) => {
          const key = channel.name.toLowerCase();
          const isStorefront = channel.kind === 'storefront';

          return (
            <li key={channel.name}>
              <Reveal index={index} className="h-full">
                <article className="border-edge-strong bg-ink flex h-full flex-col rounded-lg border p-6 md:p-8">
                  {/* Mark beside the name, not above it: both marks are square
                      glyphs rather than wordmarks, so they read as a badge on
                      the title rather than as a second title. */}
                  <div className="flex items-center gap-3">
                    <ImageSlot
                      {...slot(channel.imageSlot)}
                      className="w-11 shrink-0 rounded-md"
                      sizes="44px"
                      decorative
                    />
                    <h3 className="text-display-m text-bone">{channel.name}</h3>
                  </div>
                  <p className="text-body text-mute mt-3">{t(`home.whereToBuy.${key}.expect`)}</p>

                  <ul className="mt-6 flex-1 space-y-2.5">
                    {channel.strengths.map((strength, strengthIndex) => (
                      <li key={strength} className="flex items-start gap-2.5">
                        <Icon
                          name="check"
                          className="text-accent mt-0.5 h-4 w-4 shrink-0"
                          strokeWidth={2}
                        />
                        <span className="text-body-s text-bone">
                          {t(`home.whereToBuy.${key}.strength${strengthIndex + 1}`)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button
                      href={channel.url}
                      variant={isStorefront ? 'primary' : 'ghost'}
                      size="lg"
                      block
                    >
                      {t(`actions.open${channel.name}`)}
                    </Button>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 text-center">
        <Button to={PATHS.whereToBuy} variant="quiet">
          {t('home.whereToBuy.compare')}
        </Button>
      </div>
    </Section>
  );
}
