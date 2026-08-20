import { useTranslation } from 'react-i18next';

import { Container } from '@/components/ui/Container';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Marquee } from '@/components/reactbits';
import { site } from '@/data/site';

/**
 * Trust strip — four claims, each of which the business can stand behind.
 *
 * Desktop lays them out as a divided row. Below md they become a slow marquee,
 * because four items stacked vertically on a phone pushes the first product
 * rail below two screens of scroll.
 *
 * The marquee is decorative repetition, so the visible copies are hidden from
 * assistive tech and a single static list is exposed instead.
 */

const ICONS: Record<string, IconName> = {
  'swiss-dispatch': 'truck',
  authenticity: 'shield',
  'collector-run': 'user',
  'secure-checkout': 'lock',
};

function TrustItem({ id, label }: { id: string; label: string }) {
  return (
    <span className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
      <Icon name={ICONS[id] ?? 'check'} className="h-4 w-4 text-accent" />
      <span className="font-mono text-mono-s uppercase text-bone">{label}</span>
    </span>
  );
}

export function TrustStrip() {
  const { t } = useTranslation();

  return (
    <section aria-label={t('home.trust.label')} className="border-y border-edge bg-slab-sunk">
      {/* Desktop: divided row */}
      <Container className="hidden md:block">
        <ul className="grid grid-cols-2 divide-x divide-edge lg:grid-cols-4">
          {site.trust.map((item) => (
            <li key={item.id} className="flex flex-col gap-1 px-6 py-6 first:pl-0 last:pr-0">
              <TrustItem id={item.id} label={t(`home.trust.${item.id}.label`)} />
              <span className="pl-6.5 text-body-s text-mute">
                {t(`home.trust.${item.id}.detail`)}
              </span>
            </li>
          ))}
        </ul>
      </Container>

      {/* Mobile: slow marquee. */}
      <div className="py-4 md:hidden">
        <ul className="sr-only">
          {site.trust.map((item) => (
            <li key={item.id}>
              {t(`home.trust.${item.id}.label`)} — {t(`home.trust.${item.id}.detail`)}
            </li>
          ))}
        </ul>
        <div aria-hidden="true">
          <Marquee velocity={18} numCopies={4}>
            <span className="flex items-center gap-8 pr-8">
              {site.trust.map((item) => (
                <TrustItem
                  key={item.id}
                  id={item.id}
                  label={t(`home.trust.${item.id}.label`)}
                />
              ))}
            </span>
          </Marquee>
        </div>
      </div>
    </section>
  );
}
