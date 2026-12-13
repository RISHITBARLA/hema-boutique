import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useState } from 'react';
import { ImageLightbox } from '@/components/common/ImageLightbox';
import type { DesignImage } from '@/types';

interface DesignGalleryProps {
  images: DesignImage[];
  title: string;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isPlaceholder?: boolean;
}

export function DesignGallery({
  images,
  title,
  isFeatured = false,
  isNewArrival = false,
  isPlaceholder = false,
}: DesignGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeIndex =
    images.length > 0 ? Math.max(0, Math.min(activeIndex, images.length - 1)) : 0;
  const activeImage = images[safeIndex];
  const hasMultiple = images.length > 1;

  const handlePrevious = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="space-y-3.5">
      {/* Main Interactive Frame */}
      <div className="group relative overflow-hidden rounded-md border border-[#C9A24B]/25 bg-ivory-surface shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)]">
        {activeImage ? (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Open full-screen zoom view for ${title} (${safeIndex + 1} of ${images.length})`}
            className="block w-full cursor-zoom-in focus:outline-none"
          >
            <img
              src={activeImage.url}
              alt={activeImage.alt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </button>
        ) : (
          <div className="flex aspect-[4/3] w-full items-center justify-center text-xs uppercase tracking-[0.16em] text-ink-muted">
            HEMA BOUTIQUE Preview
          </div>
        )}

        {/* Subtle Top-Left Badges */}
        <div className="pointer-events-none absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
          {isFeatured ? (
            <span className="rounded-sm border border-gold/50 bg-maroon/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
              Signature
            </span>
          ) : null}
          {isNewArrival ? (
            <span className="rounded-sm border border-gold-hairline bg-ivory/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-maroon">
              New Arrival
            </span>
          ) : null}
        </div>

        {/* Top-Right Expand / Zoom Trigger */}
        {activeImage ? (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Zoom and expand image"
            className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-sm border border-gold-hairline bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink shadow-sm transition-colors hover:border-gold hover:text-maroon"
          >
            <ZoomIn className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
            <span className="hidden sm:inline">Zoom</span>
          </button>
        ) : null}

        {/* Prev / Next Navigation Arrows */}
        {hasMultiple ? (
          <>
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Previous design photo"
              className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8DDD0] bg-white/90 text-ink shadow-sm transition-colors hover:border-[#C9A24B] hover:bg-maroon hover:text-gold-light"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next design photo"
              className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8DDD0] bg-white/90 text-ink shadow-sm transition-colors hover:border-[#C9A24B] hover:bg-maroon hover:text-gold-light"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        ) : null}

        {/* Bottom Meta Bar */}
        <div className="pointer-events-none absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2">
          {images.length > 0 ? (
            <span className="rounded-sm bg-ink/80 px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] text-ivory">
              {safeIndex + 1} / {images.length}
            </span>
          ) : (
            <span />
          )}

          {isPlaceholder ? (
            <span className="rounded-sm bg-ink/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.08em] text-ivory">
              Placeholder Asset
            </span>
          ) : null}
        </div>
      </div>

      {/* Caption */}
      {activeImage?.caption ? (
        <p className="text-xs text-ink-muted">{activeImage.caption}</p>
      ) : null}

      {/* Thumbnail Strip */}
      {hasMultiple ? (
        <div
          role="group"
          aria-label="Design gallery thumbnails"
          className="grid grid-cols-4 gap-2.5 sm:gap-3"
        >
          {images.map((image, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={`${image.url}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View angle ${idx + 1} of ${images.length}`}
                aria-current={isActive ? 'true' : undefined}
                className={[
                  'overflow-hidden rounded-md border bg-ivory-surface transition-[border-color,opacity] duration-200',
                  isActive
                    ? 'border-[#C9A24B] ring-2 ring-[#C9A24B]/50'
                    : 'border-[#E8DDD0] opacity-75 hover:border-[#C9A24B]/65 hover:opacity-100',
                ].join(' ')}
              >
                <img
                  src={image.thumbnailUrl || image.url}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}

      <ImageLightbox
        images={images}
        activeIndex={safeIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setActiveIndex}
        title={title}
      />
    </div>
  );
}
