import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { Icon } from '@/components/ui/Icon';
import type { Crumb } from '@/lib/breadcrumbs';

/**
 * Breadcrumbs, with matching BreadcrumbList JSON-LD.
 *
 * The trail is an <ol> inside a labelled <nav>; the current page is marked with
 * aria-current and is not a link, since linking to the page you are on is
 * noise for keyboard and screen-reader users.
 */

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const { t } = useTranslation();

  return (
    <nav aria-label={t('a11y.breadcrumb')} className={className}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {index > 0 && (
                <Icon name="chevron-right" className="text-faint h-3 w-3" aria-hidden="true" />
              )}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="text-mono-s text-mute duration-quick hover:text-bone rounded-sm font-mono uppercase transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={cn(
                    'text-mono-s font-mono uppercase',
                    isLast ? 'text-bone' : 'text-mute',
                  )}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
