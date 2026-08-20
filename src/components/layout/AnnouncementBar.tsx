import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/data/site';

const STORAGE_KEY = 'pokeboost.announcement.dismissed';

/**
 * Announcement bar — thin, mono, dismissible.
 *
 * Dismissal persists so it does not nag on every visit. It renders nothing at
 * all when dismissed rather than collapsing to zero height, and the
 * --announcement-h token drops to 0 so sticky offsets stay correct.
 */
export function AnnouncementBar() {
  const { t } = useTranslation();
  // Read storage in a lazy initialiser rather than an effect. This app is a
  // pure client-side SPA with no hydration step, so there is no server markup
  // to match — and reading during the first render avoids a frame where a bar
  // the user already dismissed flashes back into view.
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      // Private mode / storage disabled — show the bar rather than crash.
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.style.setProperty('--announcement-h', dismissed ? '0px' : '2.25rem');
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div className="border-edge bg-slab-sunk relative z-40 border-b">
      <Container className="flex h-9 items-center justify-center gap-3">
        <p className="text-mono-s text-mute truncate text-center font-mono uppercase">
          {t('announcement.shipping', { threshold: site.shipping.freeThreshold })}
        </p>
        <button
          type="button"
          onClick={() => {
            window.localStorage.setItem(STORAGE_KEY, '1');
            setDismissed(true);
          }}
          className="text-mute duration-quick hover:text-bone absolute right-3 grid h-6 w-6 place-items-center rounded-sm transition-colors"
        >
          <Icon name="close" className="h-3.5 w-3.5" strokeWidth={2} />
          <span className="sr-only">{t('a11y.dismissAnnouncement')}</span>
        </button>
      </Container>
    </div>
  );
}
