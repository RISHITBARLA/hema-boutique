import { ArrowRight, MessageCircle, Search } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { formatDesignPrice } from '@/lib/format';
import { getHeaderWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { Design, SiteSettings } from '@/types';

interface HeroSectionProps {
  settings: SiteSettings;
  previewDesigns?: Design[];
}

export function HeroSection({
  settings,
  previewDesigns = [],
}: HeroSectionProps) {
  const whatsappHref = getHeaderWhatsAppHref(settings);
  const navigate = useNavigate();
  const [quickQuery, setQuickQuery] = useState('');

  const handleQuickSearch = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = quickQuery.trim();
    if (trimmed) {
      navigate(`/designs?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/designs');
    }
  };

  const cards = previewDesigns.slice(0, 2);

  return (
    <section
      aria-label="HEMA BOUTIQUE Bridal Embroidery Hero"
      className="relative overflow-hidden border-b border-gold/35 bg-maroon text-ivory"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-9">
        {/* Left: Clear, Simple Copy + Instant Search + Direct CTAs */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-maroon-deep/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-gold-light">
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" aria-hidden="true" />
            <span>Maggam • Aari • Custom Bridal Blouses</span>
          </div>

          <h1 className="mt-3 font-serif text-2xl font-semibold leading-[1.14] text-gold-light sm:text-4xl lg:text-[42px]">
            {settings.heroHeadline}
          </h1>

          <p className="mt-2.5 max-w-xl line-clamp-2 text-xs leading-relaxed text-ivory/85 sm:text-sm">
            {settings.heroSubheadline}
          </p>

          {/* Instant Search Bar to hook shoppers immediately */}
          <form
            onSubmit={handleQuickSearch}
            className="mt-4 flex max-w-md items-center overflow-hidden rounded-md border border-gold/45 bg-white shadow-luxury"
          >
            <label htmlFor="hero-quick-search" className="sr-only">
              Search blouse designs or Design ID
            </label>
            <Search
              className="ml-3 h-4 w-4 shrink-0 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="hero-quick-search"
              type="search"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Search Bridal, Sleeve, Aari, or ID (HB-001)..."
              className="h-10 w-full bg-transparent px-2.5 text-xs text-ink placeholder:text-ink-muted/75 focus:outline-none sm:h-11 sm:text-sm"
            />
            <button
              type="submit"
              className="mr-1 inline-flex h-8 shrink-0 items-center rounded-md bg-maroon px-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-gold-light transition-colors hover:bg-maroon-hover sm:h-9 sm:px-3.5"
            >
              Search
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <Button
              to="/designs"
              variant="gold"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Browse All Designs
            </Button>

            <Button
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlineLight"
              size="md"
              leftIcon={<MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />}
              onClick={() => trackWhatsAppClick({ clickType: 'hero_cta' })}
            >
              WhatsApp Enquiry
            </Button>
          </div>
        </div>

        {/* Right: Visual Trio Mosaic (Hero Photo + 2 Clickable Live Designs) */}
        <div className="lg:col-span-6">
          <div className="grid grid-cols-12 gap-2.5 sm:gap-3">
            {/* Main Showcase Visual */}
            <Link
              to="/designs"
              className={[
                'group relative overflow-hidden rounded-md border border-gold/45 bg-maroon-deep shadow-luxury-hover',
                cards.length > 0 ? 'col-span-7' : 'col-span-12',
              ].join(' ')}
            >
              {settings.heroImage ? (
                <img
                  src={settings.heroImage.url}
                  alt={settings.heroImage.alt}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : null}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between text-xs font-medium text-ivory">
                <span className="font-serif text-sm font-semibold text-gold-light sm:text-base">
                  Bridal Couture
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.08em] text-ivory/90">
                  <span>Explore</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </Link>

            {/* 2 Clickable Live Product Cards Right Inside the Hero */}
            {cards.length > 0 ? (
              <div className="col-span-5 flex flex-col gap-2.5 sm:gap-3">
                {cards.map((design) => {
                  const img = design.images[0];
                  return (
                    <Link
                      key={design.id}
                      to={`/designs/${design.slug}`}
                      className="group relative flex-1 overflow-hidden rounded-md border border-gold/40 bg-maroon-deep shadow-luxury"
                    >
                      {img ? (
                        <img
                          src={img.thumbnailUrl || img.url}
                          alt={img.alt || design.title}
                          loading="eager"
                          decoding="async"
                          className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : null}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/90 via-maroon-deep/20 to-transparent"
                      />
                      <div className="absolute inset-x-2.5 bottom-2">
                        <p className="truncate text-[10px] font-semibold uppercase tracking-[0.1em] text-gold-light">
                          {design.designId} • {formatDesignPrice(design)}
                        </p>
                        <p className="truncate font-serif text-xs font-semibold text-ivory sm:text-sm">
                          {design.title}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
