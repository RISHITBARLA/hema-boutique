import { Bookmark, Clock, Images, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShortlist } from '@/context/ShortlistContext';
import { useSiteData } from '@/context/SiteDataContext';
import { formatDesignPrice } from '@/lib/format';
import { getDesignWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { Design, SiteSettings } from '@/types';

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
  const secondaryImage = design.images[1];
  const priceDisplay = formatDesignPrice(design);

  const whatsappHref = getDesignWhatsAppHref(settings, {
    designId: design.designId,
    title: design.title,
    priceText: priceDisplay,
    description: design.description,
    imageUrl: primaryImage?.url,
    slug: design.slug,
  });

  const badge = design.isFeatured
    ? { label: 'Signature', tone: 'bg-maroon/95 border-gold/50 text-gold-light' }
    : design.isNewArrival
      ? { label: 'New', tone: 'bg-ivory/95 border-gold-hairline text-maroon' }
      : null;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-md border border-gold-hairline bg-white shadow-luxury transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-gold hover:shadow-luxury-hover">
      {/* Stretched link makes tapping anywhere on the card open full photos & details */}
      <Link
        to={`/designs/${design.slug}`}
        aria-label={`View ${design.title} (${design.designId})`}
        className="absolute inset-0 z-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      />

      {/* Portrait 4:5 Photo Frame with Instant Second-Angle Hover Preview */}
      <div className="relative aspect-[4/5] overflow-hidden bg-ivory-surface">
        {primaryImage ? (
          <>
            <img
              src={primaryImage.thumbnailUrl || primaryImage.url}
              alt={primaryImage.alt || `${design.title} (${design.designId})`}
              loading="lazy"
              decoding="async"
              className={[
                'h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-105',
                secondaryImage ? 'sm:group-hover:opacity-0' : '',
              ].join(' ')}
            />
            {secondaryImage ? (
              <img
                src={secondaryImage.thumbnailUrl || secondaryImage.url}
                alt={secondaryImage.alt || `${design.title} alternate view`}
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover opacity-0 transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-100 sm:block"
              />
            ) : null}
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center px-2 text-center text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            HEMA BOUTIQUE
          </div>
        )}

        {/* Top-Left Badge */}
        {badge ? (
          <span
            className={[
              'pointer-events-none absolute left-2 top-2 rounded-full border px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] sm:left-2.5 sm:top-2.5 sm:text-[10px]',
              badge.tone,
            ].join(' ')}
          >
            {badge.label}
          </span>
        ) : null}

        {/* Top-Right Save / Bookmark Button */}
        <button
          type="button"
          onClick={() => toggleShortlist(design.id)}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${design.title} from Saved Designs`
              : `Save ${design.title}`
          }
          className={[
            'absolute right-2 top-2 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border shadow-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:right-2.5 sm:top-2.5 sm:h-9 sm:w-9',
            saved
              ? 'border-gold bg-maroon text-gold-light'
              : 'border-gold-hairline bg-white/95 text-ink hover:border-gold hover:text-maroon',
          ].join(' ')}
        >
          <Bookmark
            className={['h-3.5 w-3.5 sm:h-4 sm:w-4', saved ? 'fill-current' : ''].join(' ')}
            aria-hidden="true"
          />
        </button>

        {/* Bottom Overlay: Design ID + Multi-Photo Count */}
        <div className="pointer-events-none absolute inset-x-2 bottom-2 flex items-center justify-between gap-1">
          <span className="rounded bg-ink/80 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-ivory backdrop-blur-sm sm:px-2 sm:text-[10px]">
            {design.designId}
          </span>
          {design.images.length > 1 ? (
            <span className="inline-flex items-center gap-1 rounded bg-ink/75 px-1.5 py-0.5 text-[9px] font-medium text-ivory backdrop-blur-sm sm:text-[10px]">
              <Images className="h-2.5 w-2.5 text-gold-light" aria-hidden="true" />
              <span>{design.images.length}</span>
            </span>
          ) : null}
        </div>
      </div>

      {/* Compact, Easy-to-Read Info & Simple WhatsApp Button */}
      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <p className="truncate text-[10px] font-medium uppercase tracking-[0.1em] text-ink-muted">
          {design.category.name}
        </p>

        <h3 className="mt-0.5 line-clamp-1 font-serif text-base font-semibold leading-snug text-ink transition-colors group-hover:text-maroon sm:text-lg">
          {design.title}
        </h3>

        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1">
          <p className="text-xs font-bold text-maroon sm:text-sm">{priceDisplay}</p>
          <span className="inline-flex items-center gap-1 text-[10px] text-ink-muted sm:text-[11px]">
            <Clock className="h-3 w-3 text-gold" aria-hidden="true" />
            <span>{design.craftingTime}</span>
          </span>
        </div>

        <div className="relative z-10 mt-2.5 pt-2 sm:mt-3 sm:border-t sm:border-gold-hairline/70 sm:pt-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${design.title} (${design.designId}) on WhatsApp`}
            onClick={() =>
              trackWhatsAppClick({
                clickType: 'design_order',
                designId: design.designId,
                designName: design.title,
                categoryName: design.category.name,
              })
            }
            className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-md bg-whatsapp-emerald px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-white shadow-sm transition-colors duration-150 hover:bg-whatsapp-emerald-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:min-h-[40px] sm:text-xs"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">WhatsApp Order</span>
          </a>
        </div>
      </div>
    </article>
  );
}
