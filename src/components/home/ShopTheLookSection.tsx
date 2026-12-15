import { ArrowRight, Clock, MessageCircle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tilt3D } from '@/components/ui/Tilt3D';
import { formatDesignPrice } from '@/lib/format';
import { getDesignWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { Design, SiteSettings } from '@/types';

interface ShopTheLookSectionProps {
  designs: Design[];
  settings: SiteSettings;
}

const HOTSPOT_COORDS = [
  { x: '32%', y: '34%', area: 'Neckline & Zardozi Border' },
  { x: '66%', y: '48%', area: 'Bridal Sleeve Motif' },
  { x: '46%', y: '70%', area: 'Back Tassel & Aari Detailing' },
];

/**
 * Wonder-inspired interactive hotspot showcase ("Inspect the Craft"):
 * lets visitors click 3D pulsing motif pins to preview featured designs and order via WhatsApp.
 */
export function ShopTheLookSection({
  designs,
  settings,
}: ShopTheLookSectionProps) {
  const spotlightDesigns = useMemo(() => {
    const ordered = [...designs].sort((a, b) => a.displayOrder - b.displayOrder);
    const featured = ordered.filter((d) => d.isFeatured);
    return (featured.length >= 3 ? featured : ordered).slice(0, 3);
  }, [designs]);

  const [activeIdx, setActiveIdx] = useState(0);

  if (spotlightDesigns.length === 0) {
    return null;
  }

  const safeIdx = Math.min(activeIdx, spotlightDesigns.length - 1);
  const activeDesign = spotlightDesigns[safeIdx];
  const activeCoord = HOTSPOT_COORDS[safeIdx] ?? HOTSPOT_COORDS[0];
  const showcaseImage =
    settings.heroImage?.url || activeDesign.images[0]?.url || '';
  const priceDisplay = formatDesignPrice(activeDesign);
  const whatsappHref = getDesignWhatsAppHref(settings, {
    designId: activeDesign.designId,
    title: activeDesign.title,
    priceText: priceDisplay,
    description: activeDesign.description,
    imageUrl: activeDesign.images[0]?.url,
    slug: activeDesign.slug,
  });

  return (
    <section
      aria-label="Inspect Embroidery Craftsmanship"
      className="perspective-stage border-t border-gold-hairline bg-ivory-surface py-14 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive Motif Lookbook"
          title="Explore Every Handcrafted Detail"
          subtitle="Select any motif pin on the bridal showcase to inspect the design specifications and enquire directly on WhatsApp."
        />

        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Interactive Hotspot Canvas */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <Tilt3D maxTilt={4}>
              <div className="relative overflow-hidden rounded-md border border-gold/40 bg-maroon-deep shadow-luxury-hover">
                {showcaseImage ? (
                  <img
                    src={showcaseImage}
                    alt={settings.heroImage?.alt || activeDesign.title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : null}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/55 via-transparent to-transparent"
                />

                {/* Interactive Hotspot Pins */}
                {spotlightDesigns.map((item, idx) => {
                  const coord = HOTSPOT_COORDS[idx] ?? HOTSPOT_COORDS[0];
                  const isActive = idx === safeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`Inspect ${item.title} (${coord.area})`}
                      aria-pressed={isActive}
                      style={{ left: coord.x, top: coord.y }}
                      className={[
                        'group absolute z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold',
                        isActive
                          ? 'scale-110 border-gold-light bg-maroon text-gold-light shadow-luxury-hover'
                          : 'border-white bg-ivory/95 text-maroon shadow-luxury hover:scale-110',
                      ].join(' ')}
                    >
                      <span
                        aria-hidden="true"
                        className={[
                          'absolute inset-0 rounded-full',
                          isActive ? 'animate-ping bg-gold/40' : '',
                        ].join(' ')}
                      />
                      <span className="relative text-xs font-bold">
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}

                <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full border border-gold/40 bg-maroon-deep/90 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-gold-light backdrop-blur-sm">
                  {activeCoord.area}
                </div>
              </div>
            </Tilt3D>
          </motion.div>

          {/* Right: Floating 3D Spotlight Design Card */}
          <motion.div
            key={activeDesign.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <Tilt3D maxTilt={5}>
              <div className="overflow-hidden rounded-md border border-gold/35 bg-white shadow-luxury-hover">
                <div className="flex items-center gap-4 border-b border-gold-hairline bg-ivory p-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md border border-gold-hairline bg-ivory-surface">
                    {activeDesign.images[0] ? (
                      <img
                        src={
                          activeDesign.images[0].thumbnailUrl ||
                          activeDesign.images[0].url
                        }
                        alt={activeDesign.images[0].alt || activeDesign.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-maroon">
                      <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>{activeDesign.designId}</span>
                      <span className="text-ink-muted">• {activeDesign.category.name}</span>
                    </div>
                    <h3 className="mt-1 truncate font-serif text-2xl font-semibold text-ink">
                      {activeDesign.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-4 p-5 sm:p-6">
                  <p className="line-clamp-3 text-sm leading-relaxed text-ink-muted">
                    {activeDesign.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-gold-hairline bg-ivory-surface px-4 py-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Estimated Price
                      </p>
                      <p className="font-serif text-xl font-semibold text-maroon">
                        {priceDisplay}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Crafting Time
                      </p>
                      <p className="inline-flex items-center gap-1 text-sm font-semibold text-ink">
                        <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>{activeDesign.craftingTime}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <Button
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="emerald"
                      size="md"
                      fullWidth
                      leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                      onClick={() =>
                        trackWhatsAppClick({
                          clickType: 'design_order',
                          designId: activeDesign.designId,
                          designName: activeDesign.title,
                          categoryName: activeDesign.category.name,
                        })
                      }
                    >
                      Order on WhatsApp
                    </Button>

                    <Link
                      to={`/designs/${activeDesign.slug}`}
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-md border border-gold/40 px-4 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:border-gold hover:bg-ivory-surface"
                    >
                      <span>View</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Tilt3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
