import { ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/Button';
import { Tilt3D } from '@/components/ui/Tilt3D';
import { getHeaderWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { SiteSettings } from '@/types';

interface HeroSectionProps {
  settings: SiteSettings;
}

export function HeroSection({ settings }: HeroSectionProps) {
  const whatsappHref = getHeaderWhatsAppHref(settings);

  return (
    <section
      aria-label="HEMA BOUTIQUE Bridal Embroidery Hero"
      className="perspective-stage relative overflow-hidden border-b border-gold/35 bg-maroon text-ivory"
    >
      {/* Subtle architectural gold hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gold/30"
      />
      {/* Ambient radial gold depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-maroon-deep/80 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-0">
        {/* Left Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 lg:py-20 xl:py-24"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-maroon-deep/70 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-gold-light shadow-luxury">
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" aria-hidden="true" />
            <span>Royal Indian Luxury • Made to Order</span>
          </div>

          <h1 className="mt-5 font-serif text-3xl font-medium uppercase leading-[1.1] tracking-[0.02em] text-gold-light sm:text-5xl lg:text-[50px] xl:text-[56px]">
            {settings.heroHeadline}
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/90 sm:text-base">
            {settings.heroSubheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button
              to="/designs"
              variant="gold"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Explore Signature Collection
            </Button>

            <Button
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlineLight"
              size="lg"
              leftIcon={<MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />}
              onClick={() => trackWhatsAppClick({ clickType: 'hero_cta' })}
            >
              Enquire on WhatsApp
            </Button>
          </div>
        </motion.div>

        {/* Right 3D Architectural Showcase Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotateY: -6 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="preserve-3d lg:col-span-6 lg:py-12"
        >
          <div className="preserve-3d relative mx-auto max-w-lg lg:max-w-none">
            {/* Back 3D Offset Architectural Plane */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -right-4 inset-0 rounded-md border border-gold/40 bg-maroon-deep/55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-3 -top-3 h-20 w-20 rounded-tl-md border-l-2 border-t-2 border-gold/60"
            />

            <Tilt3D maxTilt={8}>
              <div className="relative overflow-hidden rounded-md border border-gold/50 bg-maroon-deep shadow-luxury-hover">
                {settings.heroImage ? (
                  <img
                    src={settings.heroImage.url}
                    alt={settings.heroImage.alt}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="aspect-[5/4] w-full object-cover lg:aspect-[4/3.6]"
                  />
                ) : null}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/70 via-transparent to-transparent ring-1 ring-inset ring-gold/25"
                />

                {settings.isPlaceholder ? (
                  <span className="pointer-events-none absolute right-3 top-3 rounded-md border border-gold/35 bg-maroon-deep/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-gold-light">
                    Placeholder Editorial Visual
                  </span>
                ) : null}
              </div>
            </Tilt3D>

            {/* Floating 3D Atelier Tag */}
            <div className="animate-float-3d pointer-events-none absolute -bottom-5 left-4 z-20 hidden rounded-md border border-gold/55 bg-ivory px-4 py-3 text-ink shadow-luxury-hover sm:block">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-maroon shadow-sm">
                  <picture className="flex items-center justify-center">
                    <source srcSet="/brand/hemaas-emblem-gold.webp" type="image/webp" />
                    <img
                      src="/brand/hemaas-emblem-gold.png"
                      alt=""
                      width={712}
                      height={712}
                      aria-hidden="true"
                      className="h-7 w-7 object-contain"
                    />
                  </picture>
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    Handcrafted Maggam &amp; Aari
                  </p>
                  <p className="font-serif text-base font-semibold text-maroon">
                    Bespoke Bridal Couture
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
