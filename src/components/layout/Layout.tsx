import { type ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp';
import { useSiteData } from '@/context/SiteDataContext';
import type { SiteSettings } from '@/types';
import { Footer } from './Footer';
import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
  settings?: SiteSettings;
}

export function Layout({ children, settings: settingsOverride }: LayoutProps) {
  const { settings: siteSettings } = useSiteData();
  const settings = settingsOverride ?? siteSettings;
  const { pathname, hash } = useLocation();
  const isDesignDetailRoute = /^\/designs\/[^/]+$/.test(pathname);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <div
      className={[
        'flex min-h-screen flex-col overflow-x-clip bg-ivory text-ink',
        isDesignDetailRoute ? 'pb-20 md:pb-0' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-maroon focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-ivory"
      >
        Skip to main content
      </a>

      <Header settings={settings} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer settings={settings} />

      <FloatingWhatsApp settings={settings} />
    </div>
  );
}
