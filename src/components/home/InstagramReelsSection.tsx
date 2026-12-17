import { ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tilt3D } from '@/components/ui/Tilt3D';
import type { PromotionalReel, SiteSettings } from '@/types';

interface InstagramReelsSectionProps {
  reels: PromotionalReel[];
  settings: SiteSettings;
}

export function resolveReelPlayback(reel: PromotionalReel): {
  videoSrc?: string;
  embedSrc?: string;
} {
  if (reel.videoUrl?.trim()) {
    return { videoSrc: reel.videoUrl.trim() };
  }
  if (reel.embedUrl?.trim()) {
    if (/\.(mp4|webm)(\?.*)?$/i.test(reel.embedUrl.trim())) {
      return { videoSrc: reel.embedUrl.trim() };
    }
    return { embedSrc: reel.embedUrl.trim() };
  }
  const igMatch = (reel.instagramUrl || '')
    .trim()
    .match(/instagram\.com\/(?:[^/]+\/)?(reel|reels|p)\/([A-Za-z0-9_-]+)/i);
  if (igMatch) {
    return { embedSrc: `https://www.instagram.com/reel/${igMatch[2]}/embed` };
  }
  return {};
}

export function InstagramReelsSection({
  reels,
  settings,
}: InstagramReelsSectionProps) {
  const [activeModalReel, setActiveModalReel] =
    useState<PromotionalReel | null>(null);

  useEffect(() => {
    if (!activeModalReel) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveModalReel(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalReel]);

  const activePlayback = activeModalReel
    ? resolveReelPlayback(activeModalReel)
    : {};

  return (
    <section
      id="reels"
      aria-label="Instagram & Promotional Reels"
      className="scroll-mt-36 border-t border-gold-hairline bg-ivory py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="From the Embroidery Frame"
          title="Instagram & Promotional Reels"
          subtitle="Watch close-up stitching details, zardozi beadwork highlights, and bridal sleeve reveals from HEMA BOUTIQUE."
        />

        <div className="perspective-stage mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reels.map((reel, index) => {
            const playback = resolveReelPlayback(reel);
            const hasInlinePlayer = Boolean(
              playback.videoSrc || playback.embedSrc,
            );

            const cardMedia = (
              <div className="relative aspect-[3/4] overflow-hidden bg-maroon-deep">
                <img
                  src={reel.thumbnail.thumbnailUrl || reel.thumbnail.url}
                  alt={reel.thumbnail.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/15 transition-colors group-hover:bg-ink/25">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-light bg-maroon/90 text-gold-light shadow-luxury-hover transition-transform duration-200 group-hover:scale-105">
                    <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                </div>

                <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
                  <span className="rounded-md border border-gold/45 bg-maroon/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                    {reel.categoryLabel}
                  </span>
                </div>

                <span className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-ink/80 px-2 py-0.5 text-[11px] font-medium text-ivory">
                  {reel.duration}
                </span>

                {reel.isPlaceholder ? (
                  <span className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-ink/80 px-2 py-0.5 text-[10px] font-medium text-ivory">
                    Preview Reel
                  </span>
                ) : null}
              </div>
            );

            const cardBody = (
              <div className="flex flex-1 items-center justify-between gap-3 p-4">
                <p className="font-serif text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-maroon">
                  {reel.title}
                </p>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            );

            const cardClassName =
              'group relative flex flex-col overflow-hidden rounded-md border border-gold/25 bg-white text-left shadow-luxury transition-[border-color,box-shadow] duration-300 hover:border-gold/65 hover:shadow-luxury-hover';

            if (hasInlinePlayer) {
              return (
                <motion.div
                  key={reel.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.24) }}
                >
                  <Tilt3D maxTilt={4.5} className="h-full">
                    <button
                      type="button"
                      onClick={() => setActiveModalReel(reel)}
                      className={`${cardClassName} h-full w-full`}
                    >
                      {cardMedia}
                      {cardBody}
                    </button>
                  </Tilt3D>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.24) }}
              >
                <Tilt3D maxTilt={4.5} className="h-full">
                  <a
                    href={reel.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${cardClassName} h-full w-full`}
                  >
                    {cardMedia}
                    {cardBody}
                  </a>
                </Tilt3D>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button
            href={settings.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="maroon"
            rightIcon={<ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden="true" />}
          >
            Follow {settings.instagramHandle}
          </Button>
          <Button to="/gallery" variant="outline">
            Explore Gallery &amp; Reels
          </Button>
        </div>
      </div>

      {activeModalReel && (activePlayback.videoSrc || activePlayback.embedSrc) ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModalReel.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveModalReel(null)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-md border border-gold/40 bg-maroon-deep shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-gold/25 px-4 py-3 text-ivory">
              <p className="truncate font-serif text-lg font-semibold text-gold-light">
                {activeModalReel.title}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                {activeModalReel.instagramUrl ? (
                  <a
                    href={activeModalReel.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-gold/30 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-light hover:border-gold"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => setActiveModalReel(null)}
                  className="rounded-md border border-gold/30 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-ivory hover:border-gold"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="aspect-[9/16] max-h-[75vh] w-full bg-black">
              {activePlayback.videoSrc ? (
                <video
                  src={activePlayback.videoSrc}
                  poster={activeModalReel.thumbnail.url}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <iframe
                  src={activePlayback.embedSrc}
                  title={activeModalReel.title}
                  loading="lazy"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
