import { type ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AnnouncementBar } from '@/components/common/AnnouncementBar';
import { FloatingWhatsApp } from '@/components/common/FloatingWhatsApp';
import { ShortlistDrawer } from '@/components/common/ShortlistDrawer';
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
  const { pathname, hash, key } = useLocation();
  const isDesignDetailRoute = /^\/designs\/[^/]+$/.test(pathname);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    const targetId = hash.slice(1);
    let attempts = 0;
    let rafId = 0;
    let timerId: number | undefined;

    const tryScroll = () => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      attempts += 1;
      if (attempts < 15) {
        timerId = window.setTimeout(() => {
          rafId = window.requestAnimationFrame(tryScroll);
        }, 40);
      }
    };

    rafId = window.requestAnimationFrame(tryScroll);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [pathname, hash, key]);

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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-maroon focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-ivory"
      >
        Skip to main content
      </a>

      <AnnouncementBar text={settings.announcementText} />
      <Header settings={settings} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer settings={settings} />

      <FloatingWhatsApp settings={settings} />
      <ShortlistDrawer />
    </div>
  );
}
