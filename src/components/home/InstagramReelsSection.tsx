import { ArrowUpRight, Play } from 'lucide-react';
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

export function InstagramReelsSection({
  reels,
  settings,
}: InstagramReelsSectionProps) {
  const [activeEmbedReel, setActiveEmbedReel] =
    useState<PromotionalReel | null>(null);

  useEffect(() => {
    if (!activeEmbedReel) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveEmbedReel(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeEmbedReel]);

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
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-light bg-maroon/90 text-gold-light shadow-[0_6px_18px_-4px_rgba(0,0,0,0.4)] transition-transform duration-200 group-hover:scale-105">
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
                    Placeholder Reel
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
                  className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            );

            const cardClassName =
              'group relative flex flex-col overflow-hidden rounded-md border border-gold/25 bg-white text-left shadow-luxury transition-[border-color,box-shadow] duration-300 hover:border-gold/65 hover:shadow-luxury-hover';

            if (reel.embedUrl) {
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
                      onClick={() => setActiveEmbedReel(reel)}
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

      {activeEmbedReel?.embedUrl ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeEmbedReel.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveEmbedReel(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-md border border-gold/40 bg-maroon-deep shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gold/25 px-4 py-3 text-ivory">
              <p className="font-serif text-lg font-semibold text-gold-light">
                {activeEmbedReel.title}
              </p>
              <button
                type="button"
                onClick={() => setActiveEmbedReel(null)}
                className="rounded-md border border-gold/30 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-ivory hover:border-gold"
              >
                Close
              </button>
            </div>
            <div className="aspect-[9/16] max-h-[75vh] w-full bg-black">
              <iframe
                src={activeEmbedReel.embedUrl}
                title={activeEmbedReel.title}
                loading="lazy"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
