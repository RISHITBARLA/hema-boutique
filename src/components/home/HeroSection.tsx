import { ArrowRight, MessageCircle } from 'lucide-react';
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
    <section aria-labelledby="hero-heading" className="bg-maroon text-ivory">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-9 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div>
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            Made to order
          </p>
          <h1
            id="hero-heading"
            className="mt-4 text-balance font-serif text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.04]"
          >
            {settings.heroHeadline}
          </h1>
          <p className="mt-5 max-w-lg text-pretty text-sm leading-relaxed text-ivory/90 sm:text-base">
            {settings.heroSubheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button
              to="/designs"
              variant="gold"
              size="md"
              className="group"
              rightIcon={<ArrowRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />}
            >
              Explore collection
            </Button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors hover:text-gold-light hover:underline hover:underline-offset-4"
              onClick={() => trackWhatsAppClick({ clickType: 'hero_cta' })}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>

        {settings.heroImage && (
          <Tilt3D maxTilt={5} className="group">
            <div className="overflow-hidden motion-safe:transition-shadow motion-safe:duration-500 group-hover:shadow-2xl">
              <img
                src={settings.heroImage.url}
                alt={settings.heroImage.alt}
                fetchPriority="high"
                className="aspect-[5/4] w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-data-[tilt=active]:scale-[1.04] lg:aspect-square xl:aspect-[10/9]"
              />
            </div>
            {settings.isPlaceholder && (
              <span className="absolute right-3 top-3 bg-maroon-deep/90 px-2.5 py-1 text-xs text-gold-light">
                Placeholder Editorial Visual
              </span>
            )}
          </Tilt3D>
        )}
      </div>
    </section>
  );
}
