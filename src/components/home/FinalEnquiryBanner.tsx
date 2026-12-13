import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getHeaderWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { SiteSettings } from '@/types';

interface FinalEnquiryBannerProps {
  settings: SiteSettings;
}

export function FinalEnquiryBanner({ settings }: FinalEnquiryBannerProps) {
  const whatsappHref = getHeaderWhatsAppHref(settings);

  return (
    <section
      aria-label="Start Your Bespoke Order"
      className="border-t border-[#E8DDD0] bg-ivory-surface py-14 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="rounded-lg border border-[#C9A24B]/25 bg-white px-6 py-10 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:px-12 sm:py-12">
          <SectionHeading
            eyebrow="Personal Atelier Assistance"
            title="Begin Your Bespoke Bridal or Festive Piece"
            subtitle="Have a wedding date or saree in mind? Message HEMA BOUTIQUE directly on WhatsApp to discuss motifs, fabric options, and crafting timelines."
          />

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Button
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="emerald"
              size="lg"
              leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
              onClick={() => trackWhatsAppClick({ clickType: 'custom_enquiry' })}
            >
              Enquire on WhatsApp
            </Button>

            <Button
              to="/designs"
              variant="outline"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Browse All Designs
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
