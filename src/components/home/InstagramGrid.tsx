import { useTranslation } from 'react-i18next';

import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { slot } from '@/data/imageManifest';
import { site } from '@/data/site';
import { INSTAGRAM_SLOT_IDS } from '@/lib/instagram';

/**
 * Instagram grid — nine square tiles.
 *
 * Hardcoded image slots for now. The seam for a live feed is documented in
 * src/lib/instagram.ts: swap INSTAGRAM_SLOT_IDS for the fetched post list and
 * this component does not change shape.
 *
 * Tiles are decorative and unlinked — a grid of nine identical "opens Instagram"
 * links is nine pieces of noise in the tab order. One CTA does the job.
 */
export function InstagramGrid() {
  const { t } = useTranslation();

  return (
    <Section
      id="instagram"
      deferPaint
      eyebrow={site.social.instagram.handle}
      title={t('home.instagram.title')}
      lede={t('home.instagram.lede')}
      action={
        <Button
          href={site.social.instagram.url}
          variant="ghost"
          trailingIcon={<Icon name="instagram" className="h-4 w-4" />}
        >
          {t('actions.followInstagram')}
        </Button>
      }
    >
      <ul className="grid grid-cols-3 gap-2 md:gap-3">
        {INSTAGRAM_SLOT_IDS.map((slotId, index) => (
          <li key={slotId}>
            <Reveal index={index}>
              <ImageSlot
                {...slot(slotId)}
                decorative
                sizes="(max-width: 768px) 33vw, 25vw"
                className="rounded-md"
              />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
