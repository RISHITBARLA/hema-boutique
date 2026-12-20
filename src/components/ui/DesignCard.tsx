import { Bookmark, Clock, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShortlist } from '@/context/ShortlistContext';
import { useSiteData } from '@/context/SiteDataContext';
import { formatDesignPrice } from '@/lib/format';
import { getDesignWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { Design, SiteSettings } from '@/types';
import { Button } from './Button';
import { Tilt3D } from './Tilt3D';

interface DesignCardProps {
  design: Design;
  settings?: SiteSettings;
}

export function DesignCard({
  design,
  settings: settingsOverride,
}: DesignCardProps) {
  const { settings: siteSettings } = useSiteData();
  const { isShortlisted, toggleShortlist } = useShortlist();
  const settings = settingsOverride ?? siteSettings;
  const saved = isShortlisted(design.id);
  const primaryImage = design.images[0];
  const priceDisplay = formatDesignPrice(design);
  const whatsappHref = getDesignWhatsAppHref(settings, {
    designId: design.designId,
    title: design.title,
    priceText: priceDisplay,
    description: design.description,
    imageUrl: primaryImage?.url,
    slug: design.slug,
  });

  // Show at most one editorial badge for a clean, uncluttered card
  const badge = design.isFeatured
    ? { label: 'Signature', tone: 'bg-maroon/95 border-gold/50 text-gold-light' }
    : design.isNewArrival
      ? { label: 'New Arrival', tone: 'bg-ivory-surface/95 border-gold-hairline text-maroon' }
      : null;

  return (
    <Tilt3D maxTilt={4.5} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-md border border-gold-hairline bg-white shadow-luxury transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 hover:border-gold hover:shadow-luxury-hover">
      {/* Stretched link makes the entire card clickable without nesting <a> tags */}
      <Link
        to={`/designs/${design.slug}`}
        aria-label={`View details for ${design.title} (${design.designId})`}
        className="absolute inset-0 z-10 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      />

      <div className="relative aspect-[4/3] overflow-hidden bg-ivory-surface">
        {primaryImage ? (
          <img
            src={primaryImage.thumbnailUrl || primaryImage.url}
            alt={primaryImage.alt || `${design.title} (${design.designId})`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-maroon px-4 text-center">
            <picture>
              <source srcSet="/brand/hemaas-emblem-gold.webp" type="image/webp" />
              <img
                src="/brand/hemaas-emblem-gold.png"
                alt=""
                width={712}
                height={712}
                aria-hidden="true"
                className="h-16 w-16 object-contain opacity-85"
              />
            </picture>
            <span className="text-[11px] uppercase tracking-[0.16em] text-gold-light/85">
              HEMA BOUTIQUE Preview
            </span>
          </div>
        )}

        {badge ? (
          <span
            className={[
              'pointer-events-none absolute left-3 top-3 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]',
              badge.tone,
            ].join(' ')}
          >
            {badge.label}
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => toggleShortlist(design.id)}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${design.title} from Bridal Shortlist`
              : `Save ${design.title} to Bridal Shortlist`
          }
          className={[
            'absolute right-2.5 top-2.5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border shadow-luxury transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold',
            saved
              ? 'border-gold bg-maroon text-gold-light'
              : 'border-gold-hairline bg-white/95 text-ink hover:border-gold hover:text-maroon',
          ].join(' ')}
        >
          <Bookmark
            className={['h-4 w-4', saved ? 'fill-current' : ''].join(' ')}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em]">
          <span className="font-semibold text-ink-muted">{design.designId}</span>
          <span className="truncate font-medium text-maroon/85">
            {design.category.name}
          </span>
        </div>

        <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-maroon">
          {design.title}
        </h3>

        <div className="mb-4 mt-2 flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-semibold text-ink sm:text-base">{priceDisplay}</p>
          <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
            <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{design.craftingTime}</span>
          </span>
        </div>

        <div className="relative z-20 mt-auto border-t border-gold-hairline pt-4">
          <Button
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="emerald"
            size="sm"
            fullWidth
            aria-label={`Order ${design.title} (${design.designId}) on WhatsApp`}
            leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
            onClick={() =>
              trackWhatsAppClick({
                clickType: 'design_order',
                designId: design.designId,
                designName: design.title,
                categoryName: design.category.name,
              })
            }
          >
            Order on WhatsApp
          </Button>
        </div>
      </div>
    </article>
    </Tilt3D>
  );
}
