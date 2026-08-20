import { useTranslation } from 'react-i18next';

import { Seo } from '@/components/seo/Seo';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { NewsletterForm } from '@/components/layout/NewsletterForm';
import { ProductRail } from '@/components/product/ProductRail';

import { Hero } from '@/components/home/Hero';
import { TrustStrip } from '@/components/home/TrustStrip';
import { FeaturedCategories } from '@/components/home/FeaturedCategories';
import { GradedSpotlight } from '@/components/home/GradedSpotlight';
import { BestSellers } from '@/components/home/BestSellers';
import { WhyPokeBoost } from '@/components/home/WhyPokeBoost';
import { WhereToBuySection } from '@/components/home/WhereToBuySection';
import { InstagramGrid } from '@/components/home/InstagramGrid';
import { Reviews } from '@/components/home/Reviews';

import { newArrivals } from '@/data/products';
import { PATHS } from '@/routes/paths';

/**
 * Home — eleven sections, in the order the brief specifies.
 *
 * Section order is the client's call (confirmed): trust strip, categories, new
 * arrivals, graded spotlight, best sellers, why, where to buy, Instagram,
 * reviews, newsletter.
 *
 * Only the hero renders above the fold, and only it carries React Bits
 * components (BlurText + Aurora — two, under the limit of three). Everything
 * below reveals on scroll via the motion-based <Reveal>.
 */
export default function HomePage() {
  const { t } = useTranslation();

  return (
    <>
      <Seo
        title={t('meta.defaultTitle')}
        description={t('meta.defaultDescription')}
        path={PATHS.home}
      />

      {/* 1 */}
      <Hero />

      {/* 2 */}
      <TrustStrip />

      {/* 3 */}
      <FeaturedCategories />

      {/* 4 */}
      <Section
        id="new-arrivals"
        deferPaint
        eyebrow={t('home.newArrivals.eyebrow')}
        title={t('home.newArrivals.title')}
        lede={t('home.newArrivals.lede')}
        action={
          <Button to={PATHS.shop} variant="ghost">
            {t('common.viewAll')}
          </Button>
        }
      >
        <ProductRail products={newArrivals} label={t('home.newArrivals.title')} />
      </Section>

      {/* 5 — signature section */}
      <GradedSpotlight />

      {/* 6 */}
      <BestSellers />

      {/* 7 */}
      <WhyPokeBoost />

      {/* 8 — the commercial hinge */}
      <WhereToBuySection />

      {/* 9 */}
      <InstagramGrid />

      {/* 10 */}
      <Reviews />

      {/* 11 */}
      <section
        aria-labelledby="home-newsletter-heading"
        className="border-edge bg-slab-sunk py-section defer-paint border-t"
      >
        <Container className="max-w-3xl text-center">
          <h2 id="home-newsletter-heading" className="text-display-l text-bone">
            {t('footer.newsletterHeading')}
          </h2>
          <p className="text-body text-mute mx-auto mt-4 max-w-xl">{t('footer.newsletterBody')}</p>
          <div className="mx-auto mt-8 max-w-md">
            <NewsletterForm />
          </div>
        </Container>
      </section>
    </>
  );
}
