import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { AnnouncementBar } from './AnnouncementBar';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { SiteSeo } from '@/components/seo/SiteSeo';

/**
 * Application shell: announcement bar, header, main landmark, footer.
 *
 * The skip link is the first focusable element on the page and targets the
 * <main> element, which carries tabIndex={-1} so focus actually lands there
 * rather than being ignored.
 */
export function RootLayout() {
  const { t } = useTranslation();

  return (
    <div className="bg-ink flex min-h-dvh flex-col">
      <SiteSeo />

      <a href="#main" className="skip-link bg-accent text-ink rounded-md px-4 py-2 font-semibold">
        {t('a11y.skipToContent')}
      </a>

      <AnnouncementBar />
      <SiteHeader />

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>

      <SiteFooter />
    </div>
  );
}
