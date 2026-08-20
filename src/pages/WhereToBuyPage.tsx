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
import { site, storefronts } from '@/data/site';
import { PATHS } from '@/routes/paths';

/**
 * /where-to-buy — the expanded version of the homepage section.
 *
 * This page exists because "there is no checkout here" needs explaining, not
 * just stating. It covers what each marketplace is, how buyer protection
 * actually works on each, what dispatch looks like, and which to pick.
 *
 * The comparison table is a real <table> with scope'd headers, because it is
 * genuinely tabular data and a screen reader should be able to navigate it by
 * row and column.
 */

const COMPARISON_ROWS = ['payment', 'protection', 'shipping', 'bestFor', 'account'] as const;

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

      {/* Platform detail */}
      {storefronts.map((storefront, index) => {
        const key = storefront.name.toLowerCase();

        return (
          <Section
            key={storefront.name}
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
                  {...slot(storefront.screenshotSlot)}
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="border-edge-strong rounded-lg"
                />
              </Reveal>

              <Reveal delay={0.1}>
                <ImageSlot
                  {...slot(storefront.imageSlot)}
                  className="mb-6 w-40 rounded-sm"
                  sizes="160px"
                />
                <h2 className="text-display-m text-bone">{storefront.name}</h2>
                <p className="text-body text-mute mt-4">{t(`whereToBuy.${key}.what`)}</p>
                <p className="text-body text-mute mt-4">{t(`whereToBuy.${key}.protection`)}</p>

                <ul className="mt-6 space-y-2.5">
                  {storefront.strengths.map((_, strengthIndex) => (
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
                  <Button href={storefront.url} size="lg">
                    {t(`actions.open${storefront.name}`)}
                  </Button>
                </div>
              </Reveal>
            </div>
          </Section>
        );
      })}

      {/* Comparison */}
      <Section
        id="comparison"
        eyebrow={t('whereToBuy.compare.eyebrow')}
        title={t('whereToBuy.compare.title')}
        lede={t('whereToBuy.compare.lede')}
        divided
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left">
            <caption className="sr-only">{t('whereToBuy.compare.title')}</caption>
            <thead>
              <tr className="border-edge border-b">
                <th
                  scope="col"
                  className="text-mono-s text-mute w-1/3 py-3 pr-4 font-mono uppercase"
                >
                  {t('whereToBuy.compare.aspect')}
                </th>
                <th scope="col" className="text-mono-s text-accent py-3 pr-4 font-mono uppercase">
                  Cardmarket
                </th>
                <th scope="col" className="text-mono-s text-accent py-3 font-mono uppercase">
                  Ricardo
                </th>
              </tr>
            </thead>
            <tbody className="divide-edge divide-y">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row}>
                  <th scope="row" className="text-body-s text-mute py-4 pr-4 align-top font-normal">
                    {t(`whereToBuy.compare.rows.${row}.label`)}
                  </th>
                  <td className="text-body-s text-bone py-4 pr-4 align-top">
                    {t(`whereToBuy.compare.rows.${row}.cardmarket`)}
                  </td>
                  <td className="text-body-s text-bone py-4 align-top">
                    {t(`whereToBuy.compare.rows.${row}.ricardo`)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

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
            <dl className="border-edge mt-6 grid gap-4 border-t pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-mono-s text-mute font-mono uppercase">
                  {t('whereToBuy.dispatch.timeLabel')}
                </dt>
                <dd className="text-mono-m text-bone mt-1 font-mono">
                  {site.shipping.dispatchTime}
                </dd>
              </div>
              <div>
                <dt className="text-mono-s text-mute font-mono uppercase">
                  {t('whereToBuy.dispatch.rateLabel')}
                </dt>
                <dd className="text-mono-m text-bone mt-1 font-mono">
                  CHF {site.shipping.standardRate}.00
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
            <Button href={site.storefronts.cardmarket.url} size="lg">
              {t('actions.openCardmarket')}
            </Button>
            <Button href={site.storefronts.ricardo.url} variant="ghost" size="lg">
              {t('actions.openRicardo')}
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
