import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useSiteData } from '@/context/SiteDataContext';
import { getFloatingWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { SiteSettings } from '@/types';

interface FloatingWhatsAppProps {
  settings?: SiteSettings;
}

export function FloatingWhatsApp({
  settings: settingsOverride,
}: FloatingWhatsAppProps) {
  const { settings: siteSettings } = useSiteData();
  const settings = settingsOverride ?? siteSettings;
  const { pathname } = useLocation();
  const href = getFloatingWhatsAppHref(settings);

  // Prevent overlap with the mobile sticky bottom CTA bar on /designs/:slug
  const isDesignDetailRoute = /^\/designs\/[^/]+$/.test(pathname);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with HEMA BOUTIQUE"
      onClick={() => trackWhatsAppClick({ clickType: 'floating_button' })}
      className={[
        'fixed bottom-5 right-5 z-40 items-center gap-2.5 rounded-full bg-whatsapp-floating px-4 py-3 text-xs font-semibold tracking-[0.04em] text-white shadow-pill transition-all duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-floating-hover sm:bottom-6 sm:right-6 sm:px-5 sm:text-sm',
        isDesignDetailRoute ? 'hidden md:inline-flex' : 'inline-flex',
      ].join(' ')}
    >
      <MessageCircle className="h-5 w-5 shrink-0 fill-current" aria-hidden="true" />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
