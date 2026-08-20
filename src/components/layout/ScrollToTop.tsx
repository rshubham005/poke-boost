import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Restores scroll position to the top on navigation.
 *
 * Skipped when the URL only changes its query string — the shop page writes
 * filter state into search params, and yanking the user back to the top on
 * every filter change would be hostile. Also skipped for in-page hash links.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}
