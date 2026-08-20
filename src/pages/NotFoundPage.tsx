import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { Seo } from '@/components/seo/Seo';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { sortedCategories } from '@/data/categories';
import { PATHS } from '@/routes/paths';

/**
 * 404 — on-brand, and useful rather than apologetic.
 *
 * Carries a working search box and links to every category, so a wrong URL is
 * one action away from the right one. Marked noindex: a 404 should never be in
 * a search index, and this is an SPA so the server returns 200 for it.
 */
export default function NotFoundPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  return (
    <>
      <Seo title={t('notFound.title')} description={t('notFound.body')} noIndex />

      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        {/* The 404 rendered as a slab label — the site's own motif. */}
        <p className="rounded-slab border-edge-strong bg-slab-sunk text-mono-m text-accent holo-static-edge border px-4 py-2 font-mono uppercase">
          {t('notFound.code')} · {t('notFound.codeLabel')}
        </p>

        <h1 className="text-display-l text-bone mt-8 max-w-xl">{t('notFound.title')}</h1>
        <p className="text-body text-mute mt-5 max-w-md">{t('notFound.body')}</p>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            navigate(`${PATHS.shop}?q=${encodeURIComponent(query)}`);
          }}
          className="mt-8 flex w-full max-w-md gap-2"
        >
          <label htmlFor="notfound-search" className="sr-only">
            {t('search.placeholder')}
          </label>
          <div className="relative flex-1">
            <Icon
              name="search"
              className="text-mute pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
            />
            <input
              id="notfound-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('search.placeholder')}
              className="border-edge-strong bg-slab text-body-s text-bone duration-quick placeholder:text-faint focus:border-accent h-11 w-full rounded-md border pr-3 pl-9 transition-colors"
            />
          </div>
          <Button type="submit">{t('common.search')}</Button>
        </form>

        <ul className="mt-10 flex flex-wrap justify-center gap-2">
          {sortedCategories.map((category) => (
            <li key={category.slug}>
              <Button to={PATHS.category(category.slug)} variant="outline" size="sm">
                {t(`categories.${category.slug}`)}
              </Button>
            </li>
          ))}
        </ul>

        <Button to={PATHS.home} variant="quiet" className="mt-8">
          {t('notFound.backHome')}
        </Button>
      </Container>
    </>
  );
}
