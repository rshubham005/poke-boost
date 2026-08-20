import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { cn } from '@/lib/cn';
import { PATHS } from '@/routes/paths';
import { Container } from '@/components/ui/Container';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Icon } from '@/components/ui/Icon';
import { slot } from '@/data/imageManifest';
import { availableLanguages } from '@/data/products';
import type { Category } from '@/data/categories';

/**
 * Mega-menu panel — three levels, matching the convention on both reference
 * sites: category → subcategory → card language.
 *
 * The third level is the one that matters here. Both references put language
 * inside the product title string; making it a real navigation axis is the
 * point of the whole data model.
 *
 * Keyboard: the panel is a plain list of links inside the button's own
 * disclosure, so Tab walks it in reading order and Escape closes it. There is
 * no roving tabindex, because a menu of links is a navigation region, not a
 * menu widget — ARIA's `menu` role would be wrong here and would break
 * screen-reader link navigation.
 */

export interface MegaMenuProps {
  category: Category;
  id: string;
  onNavigate: () => void;
}

export function MegaMenu({ category, id, onNavigate }: MegaMenuProps) {
  const { t } = useTranslation();

  return (
    <div
      id={id}
      className={cn(
        'absolute inset-x-0 top-full z-40',
        'border-b border-edge bg-ink/98 backdrop-blur-xl',
        'shadow-panel',
      )}
    >
      <Container className="grid gap-8 py-8 lg:grid-cols-[1.1fr_1fr_0.8fr_1fr] lg:gap-10">
        {/* Level 1 — the category itself */}
        <div>
          <p className="mb-4 font-mono text-mono-s uppercase text-accent">{t('nav.featured')}</p>
          <Link
            to={PATHS.category(category.slug)}
            onClick={onNavigate}
            className="group/link block"
          >
            <span className="text-display-m text-bone transition-colors duration-quick group-hover/link:text-accent">
              {t(`categories.${category.slug}`)}
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-body-s text-mute">{category.blurb}</p>
          <Link
            to={PATHS.category(category.slug)}
            onClick={onNavigate}
            className="mt-4 inline-flex items-center gap-1.5 font-mono text-mono-s uppercase text-bone transition-colors duration-quick hover:text-accent"
          >
            {t('common.viewAll')}
            <Icon name="arrow-right" className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Level 2 — subcategories */}
        <div>
          <p className="mb-4 font-mono text-mono-s uppercase text-mute">{t('nav.allCategories')}</p>
          <ul className="space-y-1">
            {category.subcategories.map((sub) => (
              <li key={sub.label}>
                <Link
                  to={`${PATHS.category(category.slug)}?sub=${encodeURIComponent(sub.label)}`}
                  onClick={onNavigate}
                  className="flex items-baseline gap-2 rounded-sm py-1 text-body-s text-bone transition-colors duration-quick hover:text-accent"
                >
                  {sub.label}
                  {sub.setCodes && (
                    <span className="font-mono text-mono-s uppercase text-faint">
                      {sub.setCodes.slice(0, 2).join(' ')}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Level 3 — card language */}
        <div>
          <p className="mb-4 font-mono text-mono-s uppercase text-mute">
            {t('nav.shopByLanguage')}
          </p>
          <ul className="space-y-1">
            {availableLanguages.map((language) => (
              <li key={language}>
                <Link
                  to={`${PATHS.category(category.slug)}?lang=${language}`}
                  onClick={onNavigate}
                  className="flex items-baseline gap-2.5 rounded-sm py-1 text-body-s text-bone transition-colors duration-quick hover:text-accent"
                >
                  <span className="w-6 font-mono text-mono-s uppercase text-faint">{language}</span>
                  {t(`languages.${language}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Feature slot */}
        <div>
          <Link to={PATHS.category(category.slug)} onClick={onNavigate} className="group/feat block">
            <ImageSlot
              {...slot(category.tileImageSlot)}
              className="rounded-md"
              sizes="240px"
            />
            <p className="mt-3 font-mono text-mono-s uppercase text-mute">
              {t(`categories.${category.slug}`)}
            </p>
          </Link>
        </div>
      </Container>
    </div>
  );
}
