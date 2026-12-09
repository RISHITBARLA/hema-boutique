import { MessageCircle } from 'lucide-react';
import { PLACEHOLDER_SITE_SETTINGS } from '@/data/mockData';
import { getFloatingWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { SiteSettings } from '@/types';

interface FloatingWhatsAppProps {
  settings?: SiteSettings;
}

export function FloatingWhatsApp({
  settings = PLACEHOLDER_SITE_SETTINGS,
}: FloatingWhatsAppProps) {
  const href = getFloatingWhatsAppHref(settings);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with HEMA BOUTIQUE"
      onClick={() => trackWhatsAppClick({ clickType: 'floating_button' })}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-whatsapp-floating px-4 py-3 text-xs font-semibold tracking-[0.04em] text-white shadow-pill transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-floating-hover sm:bottom-6 sm:right-6 sm:px-5 sm:text-sm"
    >
      <MessageCircle className="h-5 w-5 shrink-0 fill-current" aria-hidden="true" />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
