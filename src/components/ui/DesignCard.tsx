import { ArrowUpRight, Clock, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useSiteData } from '@/context/SiteDataContext';
import { formatDesignPrice } from '@/lib/format';
import { getDesignWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { Design, SiteSettings } from '@/types';
import { Button } from './Button';

interface DesignCardProps {
  design: Design;
  settings?: SiteSettings;
}

export function DesignCard({
  design,
  settings: settingsOverride,
}: DesignCardProps) {
  const { settings: siteSettings } = useSiteData();
  const settings = settingsOverride ?? siteSettings;
  const primaryImage = design.images[0];
  const priceDisplay = formatDesignPrice(design);
  const whatsappHref = getDesignWhatsAppHref(settings, {
    designId: design.designId,
    title: design.title,
    priceText: priceDisplay,
  });

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-md border border-[#C9A24B]/25 bg-white shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] transition-[border-color,box-shadow] duration-300 hover:border-[#C9A24B]/65 hover:shadow-[0_14px_34px_-8px_rgba(74,14,23,0.14)]"
    >
      <Link
        to={`/designs/${design.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-ivory-surface"
      >
        {primaryImage ? (
          <img
            src={primaryImage.thumbnailUrl || primaryImage.url}
            alt={primaryImage.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-[0.16em] text-ink-muted">
            HEMA BOUTIQUE Preview
          </div>
        )}

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {design.isFeatured ? (
            <span className="rounded-md border border-[#C9A24B]/50 bg-maroon/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
              Signature
            </span>
          ) : null}
          {design.isNewArrival ? (
            <span className="rounded-md border border-[#E8DDD0] bg-[#FDF0E6]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-maroon">
              New Arrival
            </span>
          ) : null}
        </div>

        {design.isPlaceholder ? (
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-md bg-ink/80 px-2 py-0.5 text-[10px] font-medium tracking-[0.08em] text-ivory">
            Placeholder Asset
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em]">
          <span className="font-semibold text-ink-muted">{design.designId}</span>
          <span className="truncate font-medium text-maroon/85">
            {design.category.name}
          </span>
        </div>

        <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-maroon">
          <Link to={`/designs/${design.slug}`} className="focus-visible:underline">
            {design.title}
          </Link>
        </h3>

        <div className="mb-4 mt-2 flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-semibold text-ink-muted sm:text-base">{priceDisplay}</p>
          <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
            <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{design.craftingTime}</span>
          </span>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#E8DDD0] pt-4">
          <Button
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="emerald"
            size="sm"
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

          <Link
            to={`/designs/${design.slug}`}
            className="inline-flex items-center gap-1 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted transition-colors hover:text-maroon"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
