import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatDesignPrice } from '@/lib/format';
import { getDesignWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { Design, SiteSettings } from '@/types';

interface MobileStickyOrderBarProps {
  design: Design;
  settings: SiteSettings;
}

export function MobileStickyOrderBar({
  design,
  settings,
}: MobileStickyOrderBarProps) {
  const priceDisplay = formatDesignPrice(design);
  const whatsappHref = getDesignWhatsAppHref(settings, {
    designId: design.designId,
    title: design.title,
    priceText: priceDisplay,
  });

  return (
    <div
      role="region"
      aria-label="Quick order bar"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E8DDD0] bg-ivory/95 px-3.5 py-2.5 shadow-[0_-6px_24px_-8px_rgba(74,14,23,0.12)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            {design.designId}
          </p>
          <p className="truncate text-sm font-semibold text-maroon">
            {priceDisplay}
          </p>
        </div>

        <Button
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="emerald"
          size="md"
          className="shrink-0"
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
  );
}
