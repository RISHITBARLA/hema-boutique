import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/Button';
import { Tilt3D } from '@/components/ui/Tilt3D';
import { getCustomDesignWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { SiteSettings } from '@/types';

interface CustomDesignBannerProps {
  settings: SiteSettings;
}

export function CustomDesignBanner({ settings }: CustomDesignBannerProps) {
  const customHref = getCustomDesignWhatsAppHref(settings);

  return (
    <section aria-label="Custom Design Enquiry" className="perspective-stage bg-ivory pb-14 pt-6 sm:pb-16 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Tilt3D maxTilt={3}>
            <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-gold/35 bg-ivory-surface px-6 py-7 shadow-luxury-hover sm:px-10 sm:py-9 md:flex-row md:items-center">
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

          <div className="shrink-0">
            <Button
              href={customHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="emerald"
              size="lg"
              leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
              onClick={() => trackWhatsAppClick({ clickType: 'custom_enquiry' })}
            >
              Order on WhatsApp
            </Button>
          </div>
            </div>
          </Tilt3D>
        </motion.div>
      </div>
    </section>
  );
}
