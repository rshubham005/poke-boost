import { useTranslation } from 'react-i18next';

import { Seo } from '@/components/seo/Seo';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { breadcrumbJsonLd } from '@/lib/breadcrumbs';
import { slot } from '@/data/imageManifest';
import { site, channels } from '@/data/site';
import { PATHS } from '@/routes/paths';

/**
 * /where-to-buy — the expanded version of the homepage section.
 *
 * This page exists because "there is no checkout here" needs explaining, not
 * just stating. It covers what each channel is for, how buyer protection
 * actually works, and what dispatch looks like.
 *
 * A side-by-side comparison table used to sit between the channel sections,
 * scoring Cardmarket against Ricardo on payment methods, protection, shipping
 * and so on. It went when Cardmarket did: there is one storefront now, and
 * scoring a marketplace against a social account on "payment methods" would be
 * meaningless. The per-channel sections already say what each one is for.
 */

export default function WhereToBuyPage() {
  const { t } = useTranslation();

  const crumbs = [{ label: t('nav.home'), to: PATHS.home }, { label: t('nav.whereToBuy') }];

  return (
    <>
      <Seo
        title={t('whereToBuy.meta.title')}
        description={t('whereToBuy.meta.description')}
        path={PATHS.whereToBuy}
        jsonLd={breadcrumbJsonLd(crumbs)}
      />

      <Container className="py-10 md:py-16">
        <Breadcrumbs items={crumbs} className="mb-7" />
        <div className="max-w-3xl">
          <p className="text-mono-s text-accent mb-4 font-mono uppercase">
            {t('whereToBuy.eyebrow')}
          </p>
          <h1 className="text-display-l text-bone">{t('whereToBuy.title')}</h1>
          <p className="text-body text-mute mt-6 max-w-prose">{t('whereToBuy.lede')}</p>
          <p className="text-body text-mute mt-4 max-w-prose">{t('whereToBuy.why')}</p>
        </div>
      </Container>

      {/* Channel detail */}
      {channels.map((channel, index) => {
        const key = channel.name.toLowerCase();

        return (
          <Section
            key={channel.name}
            id={`platform-${key}`}
            surface={index % 2 === 0 ? 'slab' : 'ink'}
            divided
          >
            <div
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <Reveal>
                <ImageSlot
                  {...slot(channel.screenshotSlot)}
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="border-edge-strong rounded-lg"
                />
              </Reveal>

              <Reveal delay={0.1}>
                {/* As on the home cards: the mark badges the title. */}
                <div className="flex items-center gap-3">
                  <ImageSlot
                    {...slot(channel.imageSlot)}
                    className="w-11 shrink-0 rounded-md"
                    sizes="44px"
                    decorative
                  />
                  <h2 className="text-display-m text-bone">{channel.name}</h2>
                </div>
                <p className="text-body text-mute mt-4">{t(`whereToBuy.${key}.what`)}</p>
                <p className="text-body text-mute mt-4">{t(`whereToBuy.${key}.protection`)}</p>

                <ul className="mt-6 space-y-2.5">
                  {channel.strengths.map((_, strengthIndex) => (
                    <li key={strengthIndex} className="flex items-start gap-2.5">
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
                    variant={channel.kind === 'storefront' ? 'primary' : 'ghost'}
                    size="lg"
                  >
                    {t(`actions.open${channel.name}`)}
                  </Button>
                </div>
              </Reveal>
            </div>
          </Section>
        );
      })}

      {/* Dispatch + packing */}
      <Section id="dispatch" surface="slab" divided>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <Reveal>
            <ImageSlot
              {...slot('wtb-packed-order')}
              sizes="(max-width: 1024px) 100vw, 36vw"
              className="rounded-lg"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-display-m text-bone">{t('whereToBuy.dispatch.title')}</h2>
            <p className="text-body text-mute mt-5">{t('whereToBuy.dispatch.body')}</p>
            <dl className="border-edge mt-6 grid gap-4 border-t pt-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-mono-s text-mute font-mono uppercase">
                  {t('whereToBuy.dispatch.timeLabel')}
                </dt>
                <dd className="text-mono-m text-bone mt-1 font-mono">
                  {t('whereToBuy.dispatch.timeValue')}
                </dd>
              </div>
              <div>
                <dt className="text-mono-s text-mute font-mono uppercase">
                  {t('whereToBuy.dispatch.cardRateLabel')}
                </dt>
                <dd className="text-mono-m text-bone mt-1 font-mono">
                  CHF {site.shipping.cardRate}.00
                </dd>
              </div>
              <div>
                <dt className="text-mono-s text-mute font-mono uppercase">
                  {t('whereToBuy.dispatch.parcelRateLabel')}
                </dt>
                <dd className="text-mono-m text-bone mt-1 font-mono">
                  CHF {site.shipping.parcelRate}.00
                </dd>
              </div>
              <div>
                <dt className="text-mono-s text-mute font-mono uppercase">
                  {t('whereToBuy.dispatch.freeLabel')}
                </dt>
                <dd className="text-mono-m text-bone mt-1 font-mono">
                  CHF {site.shipping.freeThreshold}.00
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </Section>

      {/* CTA */}
      <Section id="wtb-cta" divided>
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-display-m text-bone max-w-xl">{t('whereToBuy.cta.title')}</h2>
          <p className="text-body text-mute max-w-xl">{t('whereToBuy.cta.body')}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Button href={site.storefronts.ricardo.url} size="lg">
              {t('actions.openRicardo')}
            </Button>
            <Button href={site.social.instagram.url} variant="ghost" size="lg">
              {t('actions.openInstagram')}
            </Button>
          </div>
          <Button to={PATHS.contact} variant="quiet" className="mt-2">
            {t('whereToBuy.cta.contact')}
          </Button>
        </div>
      </Section>
    </>
  );
}
