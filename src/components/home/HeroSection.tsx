import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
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
      className="relative overflow-hidden border-b border-[#C9A24B]/35 bg-maroon text-ivory"
    >
      {/* Subtle architectural gold hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gold/30"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-0">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-7 lg:py-16 xl:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B]/35 bg-maroon-deep/60 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-gold-light">
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" aria-hidden="true" />
            <span>Royal Indian Luxury • Made to Order</span>
          </div>

          <h1 className="mt-5 font-serif text-3xl font-medium uppercase leading-[1.12] tracking-[0.02em] text-gold-light sm:text-4xl lg:text-[46px] xl:text-[52px]">
            {settings.heroHeadline}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/90 sm:text-base">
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
        </div>

        {/* Right Boutique Visual */}
        <div className="lg:col-span-5 lg:py-8">
          <div className="relative overflow-hidden rounded-md border border-[#C9A24B]/40 bg-maroon-deep shadow-[0_12px_36px_-10px_rgba(0,0,0,0.4)]">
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

            {/* Soft edge vignette into maroon backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A24B]/20"
            />

            {settings.isPlaceholder ? (
              <span className="pointer-events-none absolute bottom-3 right-3 rounded-md border border-[#C9A24B]/35 bg-maroon-deep/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-gold-light">
                Placeholder Editorial Visual
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
