import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

import { RootLayout } from '@/components/layout/RootLayout';
import { RouteFallback } from '@/components/layout/RouteFallback';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { PATHS } from '@/routes/paths';

/**
 * Route table with route-level code splitting.
 *
 * Home is lazy like everything else: it keeps the shared chrome (header,
 * footer, router, i18n) in the entry chunk and pushes every page's own weight
 * — including the React Bits pieces — behind a dynamic import.
 */
const HomePage = lazy(() => import('@/pages/HomePage'));
const ShopPage = lazy(() => import('@/pages/ShopPage'));
const CategoryPage = lazy(() => import('@/pages/CategoryPage'));
const ProductPage = lazy(() => import('@/pages/ProductPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const WhereToBuyPage = lazy(() => import('@/pages/WhereToBuyPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const FaqPage = lazy(() => import('@/pages/FaqPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const ImpressumPage = lazy(() => import('@/pages/legal/ImpressumPage'));
const PrivacyPage = lazy(() => import('@/pages/legal/PrivacyPage'));
const TermsPage = lazy(() => import('@/pages/legal/TermsPage'));
const ShippingPage = lazy(() => import('@/pages/legal/ShippingPage'));

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<RootLayout />}>
          <Route
            path={PATHS.home}
            element={
              <Suspense fallback={<RouteFallback />}>
                <HomePage />
              </Suspense>
            }
          />
          <Route
            path={PATHS.shop}
            element={
              <Suspense fallback={<RouteFallback />}>
                <ShopPage />
              </Suspense>
            }
          />
          <Route
            path="/shop/:category"
            element={
              <Suspense fallback={<RouteFallback />}>
                <CategoryPage />
              </Suspense>
            }
          />
          <Route
            path="/product/:slug"
            element={
              <Suspense fallback={<RouteFallback />}>
                <ProductPage />
              </Suspense>
            }
          />
          <Route
            path={PATHS.about}
            element={
              <Suspense fallback={<RouteFallback />}>
                <AboutPage />
              </Suspense>
            }
          />
          <Route
            path={PATHS.whereToBuy}
            element={
              <Suspense fallback={<RouteFallback />}>
                <WhereToBuyPage />
              </Suspense>
            }
          />
          <Route
            path={PATHS.contact}
            element={
              <Suspense fallback={<RouteFallback />}>
                <ContactPage />
              </Suspense>
            }
          />
          <Route
            path={PATHS.faq}
            element={
              <Suspense fallback={<RouteFallback />}>
                <FaqPage />
              </Suspense>
            }
          />

          <Route
            path={PATHS.legal.impressum}
            element={
              <Suspense fallback={<RouteFallback />}>
                <ImpressumPage />
              </Suspense>
            }
          />
          <Route
            path={PATHS.legal.privacy}
            element={
              <Suspense fallback={<RouteFallback />}>
                <PrivacyPage />
              </Suspense>
            }
          />
          <Route
            path={PATHS.legal.terms}
            element={
              <Suspense fallback={<RouteFallback />}>
                <TermsPage />
              </Suspense>
            }
          />
          <Route
            path={PATHS.legal.shipping}
            element={
              <Suspense fallback={<RouteFallback />}>
                <ShippingPage />
              </Suspense>
            }
          />

          <Route
            path="*"
            element={
              <Suspense fallback={<RouteFallback />}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </>
  );
}
