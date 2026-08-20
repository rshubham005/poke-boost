import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { Seo } from '@/components/seo/Seo';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { breadcrumbJsonLd } from '@/lib/breadcrumbs';
import { PATHS } from '@/routes/paths';

/**
 * Shared shell for the four legal pages.
 *
 * Long-form typographic layout: a single prose column at 68ch, generous line
 * height, and a persistent notice at the top that the copy is not final.
 *
 * Legal pages are noindex until the client supplies real text. Publishing
 * placeholder terms into a search index is worse than not being indexed.
 */

export interface LegalPageProps {
  titleKey: string;
  descriptionKey: string;
  path: string;
  /** Set false once the client's real copy has landed. */
  draft?: boolean;
  children: ReactNode;
}

export function LegalPage({
  titleKey,
  descriptionKey,
  path,
  draft = true,
  children,
}: LegalPageProps) {
  const { t } = useTranslation();

  const crumbs = [{ label: t('nav.home'), to: PATHS.home }, { label: t(titleKey) }];

  return (
    <>
      <Seo
        title={t(titleKey)}
        description={t(descriptionKey)}
        path={path}
        noIndex={draft}
        jsonLd={breadcrumbJsonLd(crumbs)}
      />

      <Container className="py-10 md:py-16">
        <Breadcrumbs items={crumbs} className="mb-7" />

        <div className="max-w-prose">
          <h1 className="text-display-l text-bone">{t(titleKey)}</h1>

          {draft && (
            <p className="border-accent/30 bg-accent/5 text-body-s text-bone mt-6 flex items-start gap-3 rounded-md border p-4">
              <Icon name="alert" className="text-accent mt-0.5 h-4 w-4 shrink-0" />
              <span>{t('legal.placeholderNotice')}</span>
            </p>
          )}

          <div className="mt-10 space-y-10">{children}</div>
        </div>
      </Container>
    </>
  );
}

/** A numbered section within a legal document. */
export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-display-m text-bone mb-4">{heading}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function LegalText({ children }: { children: ReactNode }) {
  return <p className="text-body text-mute">{children}</p>;
}

/** Marks copy the client must supply. Visually obvious, never subtle. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <p className="border-edge-strong bg-slab text-body-s text-mute rounded-md border border-dashed px-4 py-3">
      <span className="text-mono-s text-accent mr-2 font-mono uppercase">Placeholder</span>
      {children}
    </p>
  );
}

/** Definition row for the Impressum's legal-entity fields. */
export function LegalField({ label, value }: { label: string; value: string }) {
  const isPlaceholder = value.includes('PLACEHOLDER');

  return (
    <div className="border-edge grid grid-cols-1 gap-1 border-b py-3 sm:grid-cols-[12rem_1fr] sm:gap-4">
      <dt className="text-mono-s text-mute font-mono uppercase">{label}</dt>
      <dd className={isPlaceholder ? 'text-body-s text-accent font-mono' : 'text-body-s text-bone'}>
        {value}
      </dd>
    </div>
  );
}
