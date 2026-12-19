import { ChevronLeft, ChevronRight, ScanSearch, ZoomIn } from 'lucide-react';
import { useState } from 'react';
import { ImageLightbox } from '@/components/common/ImageLightbox';
import { Tilt3D } from '@/components/ui/Tilt3D';
import type { DesignImage } from '@/types';

export interface SilkShadeOption {
  id: string;
  label: string;
  swatchClass: string;
}

export const SILK_SHADE_OPTIONS: SilkShadeOption[] = [
  { id: 'royal-maroon', label: 'Royal Maroon', swatchClass: 'bg-maroon' },
  { id: 'deep-wine', label: 'Deep Wine', swatchClass: 'bg-maroon-deep' },
  { id: 'antique-gold', label: 'Antique Gold', swatchClass: 'bg-gold' },
  { id: 'champagne-tissue', label: 'Champagne Tissue', swatchClass: 'bg-gold-light' },
  { id: 'temple-emerald', label: 'Temple Emerald', swatchClass: 'bg-whatsapp-emerald' },
  { id: 'ivory-silk', label: 'Ivory Silk', swatchClass: 'bg-ivory-surface' },
];

interface DesignGalleryProps {
  images: DesignImage[];
  title: string;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isPlaceholder?: boolean;
  selectedShade?: SilkShadeOption | null;
}

export function DesignGallery({
  images,
  title,
  isFeatured = false,
  isNewArrival = false,
  isPlaceholder = false,
  selectedShade = null,
}: DesignGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [loupeEnabled, setLoupeEnabled] = useState(false);
  const [loupePos, setLoupePos] = useState({ x: 50, y: 50, active: false });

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

  const handleLoupeMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!loupeEnabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    setLoupePos({ x, y, active: true });
  };

  return (
    <div className="perspective-stage space-y-3.5">
      {/* Main Interactive 3D Frame */}
      <Tilt3D maxTilt={loupeEnabled ? 0 : 4} glare={!loupeEnabled}>
        <div
          onMouseMove={handleLoupeMove}
          onMouseLeave={() => setLoupePos((prev) => ({ ...prev, active: false }))}
          className="group relative overflow-hidden rounded-md border border-gold-hairline bg-ivory-surface shadow-luxury-hover"
        >
          {activeImage ? (
            <button
              type="button"
              onClick={() => {
                if (!loupeEnabled) {
                  setLightboxOpen(true);
                } else {
                  setLoupePos((prev) => ({ ...prev, active: !prev.active }));
                }
              }}
              aria-label={
                loupeEnabled
                  ? `Inspect 2.5x embroidery detail on ${title}`
                  : `Open full-screen zoom view for ${title} (${safeIndex + 1} of ${images.length})`
              }
              className={[
                'block w-full focus:outline-none',
                loupeEnabled ? 'cursor-crosshair' : 'cursor-zoom-in',
              ].join(' ')}
            >
              <img
                src={activeImage.url}
                alt={activeImage.alt}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </button>
          ) : (
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 bg-maroon px-4 text-center">
              <picture>
                <source srcSet="/brand/hemaas-logo-gold.webp" type="image/webp" />
                <img
                  src="/brand/hemaas-logo-gold.png"
                  alt=""
                  width={1015}
                  height={792}
                  aria-hidden="true"
                  className="h-28 w-auto object-contain opacity-85"
                />
              </picture>
              <span className="text-xs uppercase tracking-[0.16em] text-gold-light/85">
                HEMA BOUTIQUE Preview
              </span>
            </div>
          )}

          {/* 2.5x Embroidery Loupe Lens */}
          {loupeEnabled && activeImage && loupePos.active ? (
            <div
              aria-hidden="true"
              style={{
                left: `${loupePos.x}%`,
                top: `${loupePos.y}%`,
                backgroundImage: `url(${activeImage.url})`,
                backgroundSize: '250%',
                backgroundPosition: `${loupePos.x}% ${loupePos.y}%`,
              }}
              className="pointer-events-none absolute z-30 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold bg-ivory shadow-luxury-hover ring-4 ring-maroon/25"
            />
          ) : null}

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

          {/* Top-Right Loupe + Fullscreen Triggers */}
          {activeImage ? (
            <div className="absolute right-3.5 top-3.5 z-20 flex items-center gap-2">
              <button
                type="button"
                aria-pressed={loupeEnabled}
                onClick={() => {
                  setLoupeEnabled((prev) => !prev);
                  setLoupePos({ x: 50, y: 50, active: true });
                }}
                aria-label={loupeEnabled ? 'Disable 2.5x embroidery loupe' : 'Enable 2.5x embroidery loupe'}
                className={[
                  'inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] shadow-sm transition-colors',
                  loupeEnabled
                    ? 'border-gold bg-maroon text-gold-light'
                    : 'border-gold-hairline bg-white/95 text-ink hover:border-gold hover:text-maroon',
                ].join(' ')}
              >
                <ScanSearch className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">2.5x Loupe</span>
              </button>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Zoom and expand image"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-gold-hairline bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink shadow-sm transition-colors hover:border-gold hover:text-maroon"
              >
                <ZoomIn className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
                <span className="hidden sm:inline">Zoom</span>
              </button>
            </div>
          ) : null}

          {/* Prev / Next Navigation Arrows */}
          {hasMultiple ? (
            <>
              <button
                type="button"
                onClick={handlePrevious}
                aria-label="Previous design photo"
                className="absolute left-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold-hairline bg-white/90 text-ink shadow-sm transition-colors hover:border-gold hover:bg-maroon hover:text-gold-light"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next design photo"
                className="absolute right-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold-hairline bg-white/90 text-ink shadow-sm transition-colors hover:border-gold hover:bg-maroon hover:text-gold-light"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : null}

          {/* Bottom Meta Bar */}
          <div className="pointer-events-none absolute inset-x-3.5 bottom-3 z-20 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {images.length > 0 ? (
                <span className="rounded-sm bg-ink/80 px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] text-ivory">
                  {safeIndex + 1} / {images.length}
                </span>
              ) : null}

              {selectedShade ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-ivory/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink shadow-sm">
                  <span
                    className={`h-2.5 w-2.5 rounded-full border border-gold/60 ${selectedShade.swatchClass}`}
                    aria-hidden="true"
                  />
                  <span>{selectedShade.label}</span>
                </span>
              ) : null}
            </div>

            {isPlaceholder ? (
              <span className="rounded-sm bg-ink/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.08em] text-ivory">
                Placeholder Asset
              </span>
            ) : null}
          </div>
        </div>
      </Tilt3D>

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
                    ? 'border-gold ring-2 ring-gold/50'
                    : 'border-gold-hairline opacity-75 hover:border-gold/65 hover:opacity-100',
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
