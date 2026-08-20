import { useTranslation } from 'react-i18next';

import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Icon, type IconName } from '@/components/ui/Icon';

/**
 * Why PokéBoost — three value props, specifics rather than filler.
 *
 * Each card names a concrete practice with a number in it: where stock comes
 * from, how condition is assessed, how fast it ships. No images, because the
 * section sits between two image-heavy blocks and needs to read as a pause.
 *
 * The mono stat line is the point of each card — a claim you could check.
 */

const CARDS: { id: string; icon: IconName }[] = [
  { id: 'sourcing', icon: 'shield' },
  { id: 'condition', icon: 'search' },
  { id: 'dispatch', icon: 'truck' },
];

export function WhyPokeBoost() {
  const { t } = useTranslation();

  return (
    <Section
      id="why"
      deferPaint
      eyebrow={t('home.why.eyebrow')}
      title={t('home.why.title')}
      lede={t('home.why.lede')}
    >
      <ul className="grid gap-3 md:grid-cols-3 md:gap-4">
        {CARDS.map((card, index) => (
          <li key={card.id}>
            <Reveal index={index} className="h-full">
              <article className="border-edge bg-slab flex h-full flex-col rounded-lg border p-6">
                <Icon name={card.icon} className="text-accent h-6 w-6" />

                <h3 className="text-display-m text-bone mt-5">{t(`home.why.${card.id}.title`)}</h3>
                <p className="text-body-s text-mute mt-3 flex-1">{t(`home.why.${card.id}.body`)}</p>

                <p className="border-edge text-mono-s text-accent mt-6 border-t pt-4 font-mono uppercase">
                  {t(`home.why.${card.id}.stat`)}
                </p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
