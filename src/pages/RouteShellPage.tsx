import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PLACEHOLDER_SITE_SETTINGS } from '@/data/mockData';
import { getHeaderWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';

interface RouteShellPageProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function RouteShellPage({
  eyebrow,
  title,
  description,
}: RouteShellPageProps) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <div className="rounded-sm border border-gold-hairline bg-white px-6 py-12 shadow-luxury sm:px-12">
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={description} />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button to="/" variant="maroon">
              Return Home
            </Button>
            <Button
              href={getHeaderWhatsAppHref(PLACEHOLDER_SITE_SETTINGS)}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              leftIcon={<MessageCircle className="h-4 w-4 text-whatsapp-emerald" aria-hidden="true" />}
              onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
            >
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
