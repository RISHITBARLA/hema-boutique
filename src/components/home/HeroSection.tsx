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
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Explore collection
            </Button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:text-gold-light"
              onClick={() => trackWhatsAppClick({ clickType: 'hero_cta' })}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>

        {settings.heroImage && (
          <div className="relative">
            <img
              src={settings.heroImage.url}
              alt={settings.heroImage.alt}
              fetchPriority="high"
              className="aspect-[5/4] w-full object-cover lg:aspect-square xl:aspect-[10/9]"
            />
            {settings.isPlaceholder && (
              <span className="absolute right-3 top-3 bg-maroon-deep/90 px-2.5 py-1 text-xs text-gold-light">
                Placeholder Editorial Visual
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
