import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { getCustomDesignWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { SiteSettings } from '@/types';

interface CustomDesignBannerProps {
  settings: SiteSettings;
}

export function CustomDesignBanner({ settings }: CustomDesignBannerProps) {
  const customHref = getCustomDesignWhatsAppHref(settings);

  return (
    <section aria-label="Custom Design Enquiry" className="bg-ivory pb-14 sm:pb-16 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-sm border border-gold-hairline bg-ivory-surface px-6 py-7 shadow-luxury sm:px-10 sm:py-9 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-maroon">
              Custom Embroidery Consultation
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Have Your Own Design? Let&apos;s Create It!
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Share your reference photographs, saree border colors, or inspiration sketches directly with our master artisans on WhatsApp for custom embroidery guidance and pricing.
            </p>
          </div>

          <div className="w-full shrink-0 md:w-auto">
            <Button
              href={customHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="emerald"
              size="lg"
              fullWidth
              rightIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
              onClick={() => trackWhatsAppClick({ clickType: 'custom_enquiry' })}
            >
              Order on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
