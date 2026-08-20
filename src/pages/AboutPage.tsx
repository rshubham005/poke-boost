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
import { site } from '@/data/site';
import { PATHS } from '@/routes/paths';

/**
 * /about — the page that makes the brand feel like a person.
 *
 * Alternating text/image bands, a founder block with a real portrait slot and
 * personal detail, and a "what we stand for" list.
 *
 * The stats row is gated behind site.stats.enabled and renders nothing until
 * the client supplies real figures. Inventing "12,000 orders shipped" on a page
 * whose whole job is trust would undermine the thing it is trying to build.
 */

const BANDS = [
  { id: 'origin', imageSlot: 'about-story-origin', flip: false },
  { id: 'sourcing', imageSlot: 'about-story-sourcing', flip: true },
] as const;

const VALUES = ['honest', 'condition', 'provenance', 'pricing'] as const;

export default function AboutPage() {
  const { t } = useTranslation();

  const crumbs = [{ label: t('nav.home'), to: PATHS.home }, { label: t('nav.about') }];

  return (
    <>
      <Seo
        title={t('about.meta.title')}
        description={t('about.meta.description')}
        path={PATHS.about}
        type="article"
        jsonLd={breadcrumbJsonLd(crumbs)}
      />

      {/* Intro */}
      <Container className="py-10 md:py-16">
        <Breadcrumbs items={crumbs} className="mb-7" />
        <div className="max-w-3xl">
          <p className="text-mono-s text-accent mb-4 font-mono uppercase">{t('about.eyebrow')}</p>
          <h1 className="text-display-l text-bone">{t('about.title')}</h1>
          <p className="text-body text-mute mt-6 max-w-prose">{t('about.lede')}</p>
        </div>
      </Container>

      {/* Alternating story bands */}
      {BANDS.map((band, index) => (
        <Section
          key={band.id}
          id={`about-${band.id}`}
          surface={index % 2 === 0 ? 'ink' : 'slab'}
          divided
        >
          <div
            className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
              band.flip ? 'lg:[&>*:first-child]:order-2' : ''
            }`}
          >
            <Reveal>
              <ImageSlot
                {...slot(band.imageSlot)}
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="rounded-lg"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-display-m text-bone">{t(`about.${band.id}.title`)}</h2>
              <p className="text-body text-mute mt-5">{t(`about.${band.id}.body1`)}</p>
              <p className="text-body text-mute mt-4">{t(`about.${band.id}.body2`)}</p>
            </Reveal>
          </div>
        </Section>
      ))}

      {/* Founder */}
      <Section id="about-founder" divided>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <Reveal>
            <ImageSlot
              {...slot('about-founder-portrait')}
              sizes="(max-width: 1024px) 100vw, 36vw"
              className="rounded-lg"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-mono-s text-accent mb-3 font-mono uppercase">
              {t('about.founder.eyebrow')}
            </p>
            <h2 className="text-display-m text-bone">{t('about.founder.title')}</h2>
            <p className="text-body text-mute mt-5">{t('about.founder.body1')}</p>
            <p className="text-body text-mute mt-4">{t('about.founder.body2')}</p>
            <p className="text-body text-mute mt-4">{t('about.founder.body3')}</p>

            <p className="text-mono-s text-faint mt-6 font-mono uppercase">
              {t('about.founder.signature')}
            </p>

            {/* Stats — only when the client supplies real numbers. */}
            {site.stats.enabled && (
              <dl className="border-edge mt-8 grid grid-cols-3 gap-4 border-t pt-6">
                {site.stats.items.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-mono-s text-mute font-mono uppercase">{stat.label}</dt>
                    <dd className="text-display-m text-accent mt-1 font-mono">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>
        </div>
      </Section>

      {/* What we stand for */}
      <Section
        id="about-values"
        surface="slab"
        eyebrow={t('about.values.eyebrow')}
        title={t('about.values.title')}
        lede={t('about.values.lede')}
        divided
      >
        <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          {VALUES.map((value, index) => (
            <li key={value}>
              <Reveal index={index}>
                <div className="flex gap-4">
                  <Icon
                    name="check"
                    className="text-accent mt-1 h-5 w-5 shrink-0"
                    strokeWidth={2}
                  />
                  <div>
                    <h3 className="text-title text-bone">{t(`about.values.${value}.title`)}</h3>
                    <p className="text-body-s text-mute mt-2">{t(`about.values.${value}.body`)}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* Workspace + CTA */}
      <Section id="about-workspace" divided>
        <Reveal>
          <ImageSlot {...slot('about-workspace')} sizes="100vw" className="rounded-lg" />
        </Reveal>
        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <h2 className="text-display-m text-bone max-w-xl">{t('about.cta.title')}</h2>
          <p className="text-body text-mute max-w-xl">{t('about.cta.body')}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Button to={PATHS.shop} size="lg">
              {t('actions.browseCollection')}
            </Button>
            <Button to={PATHS.contact} variant="ghost" size="lg">
              {t('nav.contact')}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
