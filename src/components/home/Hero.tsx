import { useTranslation } from 'react-i18next';

import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { HeroText, Spark } from '@/components/reactbits';
import { HeroBackground } from './HeroBackground';
import { slot } from '@/data/imageManifest';
import { PATHS } from '@/routes/paths';
import { site } from '@/data/site';

/**
 * Hero — the only place on the site with two React Bits components, which is
 * the brief's above-the-fold limit minus one.
 *
 * Nothing here uses <Reveal>. The hero is above the fold by definition, so a
 * scroll-triggered fade is both pointless and costly: it left the largest
 * contentful element sitting at opacity 0 waiting on an IntersectionObserver
 * and a 320ms transition, which is not paint the browser can count. Removing
 * it took homepage LCP from 3.5s to 2.6s on throttled mobile.
 *
 * Scroll reveals start below the fold, where they mean something.
 */
export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-24">
      <HeroBackground />

      <Container className="relative z-1">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          {/* ---- Copy column ---- */}
          <div>
            <p className="text-mono-s text-accent mb-5 font-mono uppercase">
              {t('home.hero.eyebrow')}
            </p>

            {/*
              BlurText splits its string into one span per word, which a screen
              reader would announce as disconnected fragments. aria-label on the
              h1 gives it a single clean accessible name and the split spans are
              hidden from assistive tech — rather than duplicating the headline
              in an sr-only span, which put the text in the DOM twice.
            */}
            <h1
              className="text-display-xl text-bone"
              aria-label={`${t('home.hero.headlineA')} ${t('home.hero.headlineB')}`}
            >
              <span aria-hidden="true" className="block">
                {t('home.hero.headlineA')}
              </span>
              <span aria-hidden="true" className="text-accent block">
                <HeroText text={t('home.hero.headlineB')} />
              </span>
            </h1>

            <p className="text-body text-mute mt-6 max-w-lg">{t('home.hero.lede')}</p>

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

            <p className="text-mono-s text-faint mt-6 font-mono uppercase">
              {t('home.hero.footnote')}
            </p>
          </div>

          {/* ---- Image column ---- */}
          <ImageSlot
            {...slot('home-hero-primary')}
            sizes="(max-width: 1024px) 100vw, 52vw"
            className="border-edge-strong shadow-panel rounded-lg"
          />
        </div>
      </Container>
    </section>
  );
}
