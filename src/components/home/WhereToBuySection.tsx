import { useTranslation } from 'react-i18next';

import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { slot } from '@/data/imageManifest';
import { storefronts } from '@/data/site';
import { PATHS } from '@/routes/paths';

/**
 * Where to buy — the section that carries the site's commercial job.
 *
 * There is no cart here, so this is the conversion point: two large cards, one
 * per marketplace, each with a logo slot, a line on what to expect and an
 * outbound CTA. Given real weight (large cards, own surface, primary buttons)
 * rather than being treated as a footnote.
 *
 * Both CTAs are `primary` — unusually, two gold buttons side by side. That is
 * deliberate: neither platform is the recommended one, and styling one as
 * secondary would push buyers toward a choice we have no reason to prefer.
 */
export function WhereToBuySection() {
  const { t } = useTranslation();

  return (
    <Section
      id="where-to-buy"
      deferPaint
      eyebrow={t('home.whereToBuy.eyebrow')}
      title={t('home.whereToBuy.title')}
      lede={t('home.whereToBuy.lede')}
      surface="slab"
      divided
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {storefronts.map((storefront, index) => {
          const key = storefront.name.toLowerCase();

          return (
            <li key={storefront.name}>
              <Reveal index={index} className="h-full">
                <article className="border-edge-strong bg-ink flex h-full flex-col rounded-lg border p-6 md:p-8">
                  <ImageSlot
                    {...slot(storefront.imageSlot)}
                    className="w-40 rounded-sm"
                    sizes="160px"
                  />

                  <h3 className="text-display-m text-bone mt-6">{storefront.name}</h3>
                  <p className="text-body text-mute mt-3">{t(`home.whereToBuy.${key}.expect`)}</p>

                  <ul className="mt-6 flex-1 space-y-2.5">
                    {storefront.strengths.map((strength, strengthIndex) => (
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
                    <Button href={storefront.url} size="lg" block>
                      {t(`actions.open${storefront.name}`)}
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
