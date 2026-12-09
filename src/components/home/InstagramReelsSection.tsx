import { ArrowUpRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { PromotionalReel, SiteSettings } from '@/types';

interface InstagramReelsSectionProps {
  reels: PromotionalReel[];
  settings: SiteSettings;
}

export function InstagramReelsSection({
  reels,
  settings,
}: InstagramReelsSectionProps) {
  return (
    <section
      aria-label="Instagram & Promotional Reels"
      className="border-t border-gold-hairline bg-ivory py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="From the Embroidery Frame"
          title="Instagram & Promotional Reels"
          subtitle="Watch close-up stitching details, zardozi beadwork highlights, and bridal sleeve reveals from HEMA BOUTIQUE."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reels.map((reel) => (
            <a
              key={reel.id}
              href={reel.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col overflow-hidden rounded-sm border border-gold-hairline bg-white transition-all duration-300 hover:border-gold hover:shadow-luxury-hover"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-maroon-deep">
                <img
                  src={reel.thumbnail.url}
                  alt={reel.thumbnail.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/15 transition-colors group-hover:bg-ink/25">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-light bg-maroon/90 text-gold-light shadow-luxury transition-transform duration-200 group-hover:scale-105">
                    <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                </div>

                <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
                  <span className="rounded-sm border border-gold/40 bg-maroon/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                    {reel.categoryLabel}
                  </span>
                </div>

                <span className="pointer-events-none absolute bottom-3 left-3 rounded-sm bg-ink/80 px-2 py-0.5 text-[11px] font-medium text-ivory">
                  {reel.duration}
                </span>

                {reel.isPlaceholder ? (
                  <span className="pointer-events-none absolute bottom-3 right-3 rounded-sm bg-ink/80 px-2 py-0.5 text-[10px] font-medium text-ivory">
                    Placeholder Reel
                  </span>
                ) : null}
              </div>

              <div className="flex flex-1 items-center justify-between gap-3 p-4">
                <p className="font-serif text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-maroon">
                  {reel.title}
                </p>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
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
    </section>
  );
}
