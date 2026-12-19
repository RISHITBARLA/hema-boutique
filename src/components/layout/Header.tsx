import { MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnnouncementBar } from '@/components/common/AnnouncementBar';
import { BrandCrest } from '@/components/common/BrandCrest';
import { useSiteData } from '@/context/SiteDataContext';
import { getHeaderWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { SiteSettings } from '@/types';

const PRIMARY_NAV_ITEMS = [
  { label: 'Collection', to: '/designs' },
  { label: 'Bridal', to: '/designs?category=bridal-collection' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Custom Order', to: '/#custom-order' },
  { label: 'About', to: '/about' },
];

interface HeaderProps {
  settings?: SiteSettings;
}

function MenuMorphIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-4 w-4 items-center justify-center"
    >
      <span
        className={[
          'absolute h-[1.5px] w-4 rounded-full bg-maroon transition-transform duration-200',
          open ? 'translate-y-0 rotate-45' : '-translate-y-1',
        ].join(' ')}
      />
      <span
        className={[
          'h-1.5 w-1.5 rotate-45 bg-gold transition-all duration-150',
          open ? 'scale-50 opacity-0' : 'scale-100 opacity-100',
        ].join(' ')}
      />
      <span
        className={[
          'absolute h-[1.5px] w-4 rounded-full bg-maroon transition-transform duration-200',
          open ? 'translate-y-0 -rotate-45' : 'translate-y-1',
        ].join(' ')}
      />
    </span>
  );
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
        activeCategory !== 'bridal-collection'
      );
    }
    return location.pathname === targetPath && !location.hash;
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search, location.hash, location.key]);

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

      {/* Tier 1: Compact Brand Bar */}
      <div className="border-b border-gold-hairline">
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-1.5 sm:px-6 lg:grid-cols-3 lg:px-8 lg:py-2">
          {/* Left: Mobile Menu Pill (<lg) / Desktop Atelier Tag */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold/50 bg-white px-3.5 text-ink shadow-luxury transition-colors hover:border-gold hover:bg-ivory active:scale-95 lg:hidden"
            >
              <MenuMorphIcon open={mobileMenuOpen} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                {mobileMenuOpen ? 'Close' : 'Menu'}
              </span>
            </button>

            <div className="hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted lg:flex">
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
              <span>Bespoke Maggam Atelier</span>
            </div>
          </div>

          {/* Center: Stacked Brand Crest */}
          <div className="flex justify-center">
            <Link
              to="/"
              aria-label="HEMA BOUTIQUE Home"
              className="rounded-md transition-opacity hover:opacity-90"
            >
              <BrandCrest brandName={settings.brandName} tone="light" size="header" />
            </Link>
          </div>

          {/* Right: Header WhatsApp CTA */}
          <div className="flex items-center justify-end">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire on WhatsApp"
              onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-gold/50 bg-maroon px-3.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory shadow-luxury transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-maroon-hover sm:px-4"
            >
              <MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span className="hidden sm:inline">Enquire</span>
            </a>
          </div>
        </div>
      </div>

      {/* Tier 2: Centered 5-Item Luxury Navigation (Desktop) */}
      <nav
        aria-label="Primary navigation"
        className="hidden border-b border-gold-hairline bg-ivory lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-8">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={[
                  'relative py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200',
                  active ? 'text-maroon' : 'text-ink-muted hover:text-maroon',
                ].join(' ')}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={[
                    'absolute bottom-0 left-0 right-0 h-[2px] bg-gold transition-transform duration-200',
                    active ? 'scale-x-100' : 'scale-x-0',
                  ].join(' ')}
                />
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-50 lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-ink/50 backdrop-blur-md"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full w-full max-w-xs flex-col border-r border-gold/30 bg-ivory shadow-luxury-hover"
            >
              <div className="flex items-center justify-between border-b border-gold-hairline px-5 py-3">
                <BrandCrest brandName={settings.brandName} tone="light" size="drawer" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/45 bg-white text-maroon shadow-sm transition-colors hover:border-gold hover:bg-ivory-surface"
                >
                  <MenuMorphIcon open />
                </button>
              </div>

              <nav aria-label="Mobile menu links" className="flex-1 overflow-y-auto px-5 py-6">
                <ul className="space-y-1.5">
                  {PRIMARY_NAV_ITEMS.map((item) => {
                    const active = isNavItemActive(item.to);
                    return (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={() => setMobileMenuOpen(false)}
                          className={[
                            'flex min-h-[44px] items-center justify-between rounded-md border px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-colors',
                            active
                              ? 'border-gold/60 bg-ivory-surface text-maroon shadow-luxury'
                              : 'border-transparent text-ink hover:border-gold-hairline hover:bg-white',
                          ].join(' ')}
                        >
                          <span>{item.label}</span>
                          <span
                            className={[
                              'h-1.5 w-1.5 rotate-45',
                              active ? 'bg-maroon' : 'bg-gold',
                            ].join(' ')}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 border-t border-gold-hairline pt-6">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    Policies &amp; Care
                  </p>
                  <ul className="space-y-1 text-sm">
                    <li>
                      <Link
                        to="/privacy"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex min-h-[44px] items-center text-ink-muted transition-colors hover:text-maroon"
                      >
                        Privacy Policy
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/terms"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex min-h-[44px] items-center text-ink-muted transition-colors hover:text-maroon"
                      >
                        Terms &amp; Conditions
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 rounded-md border border-gold-hairline bg-ivory-surface p-4 text-xs leading-relaxed text-ink-muted shadow-luxury">
                  <p className="font-semibold uppercase tracking-[0.12em] text-maroon">
                    Two Flexible Fabric Options
                  </p>
                  <p className="mt-1.5">
                    Send your own blouse fabric or ask HEMA BOUTIQUE to arrange the fabric and craft the complete piece.
                  </p>
                </div>
              </nav>

              <div className="flex justify-center border-t border-gold-hairline bg-white px-5 py-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Enquire on WhatsApp"
                  onClick={() => {
                    trackWhatsAppClick({ clickType: 'header_cta' });
                    setMobileMenuOpen(false);
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-gold/50 bg-maroon px-6 text-xs font-semibold uppercase tracking-[0.12em] text-ivory shadow-luxury transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-maroon-hover"
                >
                  <MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
