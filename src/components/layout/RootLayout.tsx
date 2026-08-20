import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

/**
 * Application shell.
 *
 * Header, footer and announcement bar arrive in phase 4; for now this provides
 * the landmark structure and the skip link so the accessibility scaffolding is
 * correct from the start.
 */
export function RootLayout() {
  const { t } = useTranslation();

  return (
    <div className="bg-ink flex min-h-dvh flex-col">
      <a href="#main" className="skip-link bg-accent text-ink rounded-md px-4 py-2">
        {t('a11y.skipToContent')}
      </a>

      {/* <AnnouncementBar /> and <SiteHeader /> — phase 4 */}

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>

      {/* <SiteFooter /> — phase 4 */}
    </div>
  );
}
