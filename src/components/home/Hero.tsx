import { useTranslation } from 'react-i18next';

import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { HeroText, Spark } from '@/components/reactbits';
import { HeroBackground } from './HeroBackground';
import { slot } from '@/data/imageManifest';
import { PATHS } from '@/routes/paths';
import { site } from '@/data/site';

/**
 * Hero — the only place on the site with two React Bits components, which is
 * the brief's above-the-fold limit minus one.
 *
 * The h1 is composed of a static first line and an animated second line. The
 * animated part is inside the same h1 so the heading outline stays correct, and
 * the full text is duplicated in an sr-only span because BlurText splits the
 * string into per-word spans that screen readers would otherwise read as
 * disconnected fragments.
 */
export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden pb-16 pt-12 lg:pb-24 lg:pt-16">
      <HeroBackground />

      <Container className="relative z-1">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          {/* ---- Copy column ---- */}
          <div>
            <Reveal>
              <p className="mb-5 font-mono text-mono-s uppercase text-accent">
                {t('home.hero.eyebrow')}
              </p>
            </Reveal>

            <h1 className="text-display-xl text-bone">
              <span className="sr-only">
                {t('home.hero.headlineA')} {t('home.hero.headlineB')}
              </span>
              <span aria-hidden="true" className="block">
                {t('home.hero.headlineA')}
              </span>
              <span aria-hidden="true" className="block text-accent">
                <HeroText text={t('home.hero.headlineB')} />
              </span>
            </h1>

            <Reveal delay={0.15}>
              <p className="mt-6 max-w-lg text-body text-mute">{t('home.hero.lede')}</p>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Spark>
                  <Button to={PATHS.shop} size="lg">
                    {t('actions.browseCollection')}
                  </Button>
                </Spark>
                <Button href={site.storefronts.cardmarket.url} variant="ghost" size="lg">
                  {t('actions.buyOnCardmarket')}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.35}>
              <p className="mt-6 font-mono text-mono-s uppercase text-faint">
                {t('home.hero.footnote')}
              </p>
            </Reveal>
          </div>

          {/* ---- Image column ---- */}
          <Reveal delay={0.1} direction="left" distance={24}>
            <ImageSlot
              {...slot('home-hero-primary')}
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="rounded-lg border-edge-strong shadow-panel"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
