import { Menu, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnnouncementBar } from '@/components/common/AnnouncementBar';
import { BrandCrest } from '@/components/common/BrandCrest';
import { Button } from '@/components/ui/Button';
import { useSiteData } from '@/context/SiteDataContext';
import { getHeaderWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { SiteSettings } from '@/types';

const PRIMARY_NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Signature Collection', to: '/designs' },
  { label: 'Bridal Collection', to: '/designs?category=bridal-collection' },
  { label: 'Blouse Designs', to: '/designs?category=blouse-designs' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Gallery & Reels', to: '/gallery' },
  { label: 'About Us', to: '/about' },
];

interface HeaderProps {
  settings?: SiteSettings;
}

export function Header({ settings: settingsOverride }: HeaderProps) {
  const { settings: siteSettings } = useSiteData();
  const settings = settingsOverride ?? siteSettings;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const whatsappHref = getHeaderWhatsAppHref(settings);

  const isNavItemActive = (to: string): boolean => {
    const [targetPath, targetQuery] = to.split('?');
    const currentParams = new URLSearchParams(location.search);
    const activeCategory = currentParams.get('category');

    if (to.includes('#')) {
      return location.pathname === '/' && location.hash === `#${to.split('#')[1]}`;
    }
    if (targetQuery) {
      const targetParams = new URLSearchParams(targetQuery);
      const targetCategory = targetParams.get('category');
      return (
        location.pathname === targetPath &&
        Boolean(targetCategory) &&
        activeCategory === targetCategory
      );
    }
    if (targetPath === '/designs') {
      return (
        location.pathname === '/designs' &&
        activeCategory !== 'bridal-collection' &&
        activeCategory !== 'blouse-designs'
      );
    }
    return location.pathname === targetPath && !location.hash;
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-30 bg-ivory/95 backdrop-blur-md">
      <AnnouncementBar text={settings.announcementText} />

      {/* Tier 1: Brand Bar (Stacked Crest + Header WhatsApp CTA) */}
      <div className="border-b border-gold-hairline/80">
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:grid-cols-3 lg:px-8 lg:py-3.5">
          {/* Left: Mobile Drawer Trigger / Desktop Spacer */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gold-hairline bg-white text-ink transition-colors hover:border-gold hover:text-maroon lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="hidden lg:flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted">
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
              <span>Bespoke Maggam Atelier</span>
            </div>
          </div>

          {/* Center: Stacked Brand Crest */}
          <div className="flex justify-center">
            <Link
              to="/"
              aria-label="HEMA BOUTIQUE Home"
              className="rounded-sm transition-opacity hover:opacity-90"
            >
              <BrandCrest brandName={settings.brandName} layout="stacked" />
            </Link>
          </div>

          {/* Right: Header Maroon WhatsApp CTA */}
          <div className="flex items-center justify-end">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
              className="inline-flex items-center gap-2 rounded-sm border border-gold/40 bg-maroon px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory transition-colors duration-200 hover:bg-maroon-hover sm:px-4 sm:py-2.5"
            >
              <span className="hidden sm:inline">Enquire on WhatsApp</span>
              <MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span className="sr-only sm:hidden">Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Tier 2: Centered Luxury Navigation (Desktop) */}
      <nav
        aria-label="Primary navigation"
        className="hidden border-b border-gold-hairline bg-ivory lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-7 px-8 xl:gap-9">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={[
                  'relative py-3 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200',
                  active
                    ? 'text-maroon after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-gold'
                    : 'text-ink-muted hover:text-maroon',
                ].join(' ')}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen ? (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            className="fixed inset-0 bg-ink/55 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="relative flex h-full w-full max-w-xs flex-col border-r border-gold-hairline bg-ivory shadow-2xl">
            <div className="flex items-center justify-between border-b border-gold-hairline px-5 py-4">
              <BrandCrest brandName={settings.brandName} compact showSubtitle />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold-hairline bg-white text-ink transition-colors hover:border-gold hover:text-maroon"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="flex-1 overflow-y-auto px-5 py-6">
              <ul className="space-y-1">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const active = isNavItemActive(item.to);
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className={[
                          'flex items-center justify-between rounded-sm border px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors',
                          active
                            ? 'border-gold bg-ivory-surface text-maroon'
                            : 'border-transparent text-ink hover:border-gold-hairline hover:bg-white',
                        ].join(' ')}
                      >
                        <span>{item.label}</span>
                        <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 border-t border-gold-hairline pt-6">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Policies &amp; Care
                </p>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link
                      to="/privacy"
                      className="block py-1 text-ink-muted transition-colors hover:text-maroon"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/terms"
                      className="block py-1 text-ink-muted transition-colors hover:text-maroon"
                    >
                      Terms &amp; Conditions
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="mt-6 rounded-sm border border-gold-hairline bg-ivory-surface p-4 text-xs leading-relaxed text-ink-muted">
                <p className="font-semibold uppercase tracking-[0.12em] text-maroon">
                  Two Flexible Fabric Options
                </p>
                <p className="mt-1.5">
                  Send your own blouse fabric or ask HEMA BOUTIQUE to arrange the fabric and craft the complete piece.
                </p>
              </div>
            </nav>

            <div className="border-t border-gold-hairline bg-white p-5">
              <Button
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="maroon"
                fullWidth
                leftIcon={<MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />}
                onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
              >
                Enquire on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
