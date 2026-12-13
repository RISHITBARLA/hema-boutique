import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { type MouseEvent, useCallback, useEffect, useState } from 'react';
import type { DesignImage } from '@/types';

interface ImageLightboxProps {
  images: DesignImage[];
  activeIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  title?: string;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.75;

export function ImageLightbox({
  images,
  activeIndex,
  isOpen,
  onClose,
  onChangeIndex,
  title,
}: ImageLightboxProps) {
  const [zoomScale, setZoomScale] = useState(1);
  const [panOrigin, setPanOrigin] = useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
  });

  const safeIndex =
    images.length > 0 ? Math.max(0, Math.min(activeIndex, images.length - 1)) : 0;
  const currentImage = images[safeIndex];
  const hasMultiple = images.length > 1;

  const goPrevious = useCallback(() => {
    if (!hasMultiple) return;
    onChangeIndex((safeIndex - 1 + images.length) % images.length);
  }, [hasMultiple, images.length, onChangeIndex, safeIndex]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    onChangeIndex((safeIndex + 1) % images.length);
  }, [hasMultiple, images.length, onChangeIndex, safeIndex]);

  const handleZoomIn = useCallback(() => {
    setZoomScale((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomScale((prev) => {
      const next = Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2)));
      if (next === 1) {
        setPanOrigin({ x: 50, y: 50 });
      }
      return next;
    });
  }, []);

  const handleResetZoom = useCallback(() => {
    setZoomScale(1);
    setPanOrigin({ x: 50, y: 50 });
  }, []);

  // Reset zoom when changing slides or closing modal
  useEffect(() => {
    setZoomScale(1);
    setPanOrigin({ x: 50, y: 50 });
  }, [safeIndex, isOpen]);

  // Keyboard navigation + body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        goPrevious();
      } else if (event.key === 'ArrowRight') {
        goNext();
      } else if (event.key === '+' || event.key === '=') {
        handleZoomIn();
      } else if (event.key === '-') {
        handleZoomOut();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goNext, goPrevious, handleZoomIn, handleZoomOut, isOpen, onClose]);

  if (!isOpen || !currentImage) {
    return null;
  }

  const handleStageMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (zoomScale <= 1) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    setPanOrigin({ x, y });
  };

  const handleToggleImageZoom = (event: MouseEvent<HTMLButtonElement>) => {
    if (zoomScale > 1) {
      handleResetZoom();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
      setPanOrigin({ x, y });
    }
    setZoomScale(2);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title ? `${title} image gallery lightbox` : 'Image gallery lightbox'}
      className="fixed inset-0 z-50 flex flex-col bg-ink/95 text-ivory backdrop-blur-sm"
    >
      {/* Top Toolbar */}
      <div className="flex items-center justify-between gap-4 border-b border-gold/25 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          {title ? (
            <p className="truncate font-serif text-lg font-semibold text-gold-light sm:text-xl">
              {title}
            </p>
          ) : null}
          <p className="text-xs tracking-[0.12em] text-ivory/75 uppercase">
            Image {safeIndex + 1} of {images.length} • Click image to{' '}
            {zoomScale > 1 ? 'reset zoom' : 'zoom 2x'}
          </p>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoomScale <= MIN_ZOOM}
            aria-label="Zoom out"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold/30 bg-maroon-deep/70 text-ivory transition-colors hover:border-gold hover:text-gold-light disabled:opacity-40"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>

          <span className="hidden min-w-[3.25rem] text-center text-xs font-semibold text-gold-light sm:inline-block">
            {Math.round(zoomScale * 100)}%
          </span>

          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoomScale >= MAX_ZOOM}
            aria-label="Zoom in"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold/30 bg-maroon-deep/70 text-ivory transition-colors hover:border-gold hover:text-gold-light disabled:opacity-40"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </button>

          {zoomScale > 1 ? (
            <button
              type="button"
              onClick={handleResetZoom}
              aria-label="Reset zoom"
              className="inline-flex h-9 items-center gap-1 rounded-sm border border-gold/30 bg-maroon-deep/70 px-2.5 text-xs font-medium text-ivory transition-colors hover:border-gold hover:text-gold-light"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold/40 bg-maroon text-gold-light transition-colors hover:bg-maroon-hover"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8">
        {hasMultiple ? (
          <button
            type="button"
            onClick={goPrevious}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-maroon/90 text-gold-light shadow-lg transition-colors hover:bg-maroon-hover sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : null}

        <div
          onMouseMove={handleStageMouseMove}
          className="relative flex max-h-full max-w-5xl items-center justify-center overflow-hidden rounded-sm border border-gold/30 bg-maroon-deep shadow-2xl"
        >
          <button
            type="button"
            onClick={handleToggleImageZoom}
            aria-label={zoomScale > 1 ? 'Reset image zoom' : 'Zoom into embroidery detail'}
            className={[
              'block focus:outline-none',
              zoomScale > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in',
            ].join(' ')}
          >
            <img
              src={currentImage.url}
              alt={currentImage.alt}
              decoding="async"
              style={{
                transform: `scale(${zoomScale})`,
                transformOrigin: `${panOrigin.x}% ${panOrigin.y}%`,
              }}
              className="max-h-[70vh] w-auto max-w-full object-contain transition-transform duration-200 ease-out select-none"
            />
          </button>
        </div>

        {hasMultiple ? (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-maroon/90 text-gold-light shadow-lg transition-colors hover:bg-maroon-hover sm:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {/* Caption & Thumbnail Strip */}
      <div className="border-t border-gold/25 bg-maroon-deep/60 px-4 py-3 sm:px-6">
        {currentImage.caption ? (
          <p className="mb-3 text-center text-xs text-ivory/85 sm:text-sm">
            {currentImage.caption}
          </p>
        ) : null}

        {hasMultiple ? (
          <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {images.map((image, idx) => (
              <button
                key={`${image.url}-${idx}`}
                type="button"
                onClick={() => onChangeIndex(idx)}
                aria-label={`Select image ${idx + 1} of ${images.length}`}
                aria-current={idx === safeIndex}
                className={[
                  'h-12 w-16 shrink-0 overflow-hidden rounded-md border transition-[border-color,opacity] duration-200',
                  idx === safeIndex
                    ? 'border-gold-light ring-2 ring-gold'
                    : 'border-gold/25 opacity-60 hover:opacity-100',
                ].join(' ')}
              >
                <img
                  src={image.thumbnailUrl || image.url}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
