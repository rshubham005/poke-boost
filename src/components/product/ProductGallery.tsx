import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Icon } from '@/components/ui/Icon';
import { useFocusTrap, useScrollLock } from '@/hooks/useFocusTrap';
import { slot } from '@/data/imageManifest';

/**
 * Product image gallery — main image, thumbnail strip, lightbox.
 *
 * The thumbnail strip is a tablist rather than a list of buttons: the thumbs
 * select which image the main panel shows, which is exactly the tabs pattern,
 * and it gives keyboard users arrow-key movement for free.
 *
 * A single-image product renders no strip at all — one tab is not a tablist.
 */

export interface ProductGalleryProps {
  imageSlots: string[];
  productName: string;
}

export function ProductGallery({ imageSlots, productName }: ProductGalleryProps) {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const lightboxRef = useFocusTrap<HTMLDivElement>(lightboxOpen, () => setLightboxOpen(false));
  useScrollLock(lightboxOpen);

  const activeSlot = slot(imageSlots[active]);

  return (
    <div>
      {/* Main image */}
      <button
        type="button"
        onClick={() => setLightboxOpen(true)}
        className="focus-ring-slab group relative block w-full cursor-zoom-in overflow-hidden rounded-lg"
      >
        <ImageSlot
          {...activeSlot}
          priority
          sizes="(max-width: 1024px) 100vw, 46vw"
          className="border-edge rounded-lg"
        />
        <span className="bg-ink/80 text-mono-s text-bone duration-quick absolute right-3 bottom-3 flex items-center gap-1.5 rounded-sm px-2 py-1 font-mono uppercase opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Icon name="search" className="h-3.5 w-3.5" />
          {t('a11y.openLightbox')}
        </span>
      </button>

      {/* Thumbnails */}
      {imageSlots.length > 1 && (
        <div
          role="tablist"
          aria-label={t('a11y.productGallery')}
          className="mt-3 flex gap-2 overflow-x-auto pb-1"
        >
          {imageSlots.map((slotId, index) => {
            const selected = index === active;
            return (
              <button
                key={slotId}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowRight') {
                    event.preventDefault();
                    setActive((index + 1) % imageSlots.length);
                  } else if (event.key === 'ArrowLeft') {
                    event.preventDefault();
                    setActive((index - 1 + imageSlots.length) % imageSlots.length);
                  }
                }}
                className={cn(
                  'duration-quick w-20 shrink-0 overflow-hidden rounded-md border transition-colors',
                  selected ? 'border-accent' : 'border-edge hover:border-edge-strong',
                )}
              >
                <ImageSlot {...slot(slotId)} decorative sizes="80px" className="border-0" />
                <span className="sr-only">
                  {productName} — {t('common.of')} {index + 1}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-70 flex items-center justify-center p-4"
          role="presentation"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label={t('a11y.closeLightbox')}
            onClick={() => setLightboxOpen(false)}
            className="bg-ink/95 fixed inset-0 cursor-zoom-out backdrop-blur-sm"
          />
          <div
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label={productName}
            tabIndex={-1}
            className="relative max-h-full w-full max-w-3xl overflow-auto"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="border-edge-strong bg-slab text-bone duration-quick hover:border-accent hover:text-accent absolute top-3 right-3 z-1 grid h-10 w-10 place-items-center rounded-sm border transition-colors"
            >
              <Icon name="close" />
              <span className="sr-only">{t('a11y.closeLightbox')}</span>
            </button>
            <ImageSlot {...activeSlot} priority sizes="90vw" className="rounded-lg" />
          </div>
        </div>
      )}
    </div>
  );
}
