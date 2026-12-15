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
        'group fixed bottom-5 right-5 z-40 h-12 w-12 items-center justify-center rounded-full bg-whatsapp-floating text-white shadow-pill transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-whatsapp-floating-hover active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 md:bottom-6 md:right-6 md:h-auto md:min-h-[44px] md:w-auto md:gap-2 md:px-4 md:py-2.5 md:text-sm md:font-semibold',
        isDesignDetailRoute ? 'hidden md:inline-flex' : 'inline-flex',
      ].join(' ')}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-whatsapp-floating/40 opacity-0 transition-opacity group-hover:animate-ping group-hover:opacity-60"
      />
      <MessageCircle className="relative h-5 w-5 shrink-0 fill-current" aria-hidden="true" />
      <span className="relative hidden md:inline">WhatsApp</span>
    </a>
  );
}
