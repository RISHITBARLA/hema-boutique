import { Bookmark, MessageCircle, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandCrest } from '@/components/common/BrandCrest';
import { useShortlist } from '@/context/ShortlistContext';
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
  const { shortlistedIds, setDrawerOpen } = useShortlist();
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
    <header className="sticky top-0 z-30 border-b border-gold-hairline bg-ivory/95 backdrop-blur-md">
      {/* Tier 1: Left Emblem | Center Wordmark Logo | Right Enquire CTA */}
      <div className="border-b border-gold-hairline/70">
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-2 px-3.5 py-2 sm:px-6 lg:grid-cols-3 lg:px-8 lg:py-2.5">
          {/* Left: Mobile Menu Button (<lg) + Desktop H Emblem (lg+) */}
          <div className="flex items-center justify-start gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gold/45 bg-white text-ink transition-colors hover:border-gold hover:bg-ivory-surface active:scale-95 lg:hidden"
            >
              <MenuMorphIcon open={mobileMenuOpen} />
            </button>

            <Link
              to="/"
              aria-label="HEMA BOUTIQUE Home"
              className="hidden rounded-md py-0.5 transition-opacity hover:opacity-90 lg:inline-flex"
            >
              <BrandCrest brandName={settings.brandName} variant="emblem" />
            </Link>
          </div>

          {/* Center: Hemaa's BOUTIQUE Wordmark Logo */}
          <div className="flex justify-center">
            <Link
              to="/"
              aria-label="HEMA BOUTIQUE Home"
              className="inline-flex items-center justify-center rounded-md py-0.5 transition-opacity hover:opacity-90"
            >
              <BrandCrest
                brandName={settings.brandName}
                variant="wordmark"
                size="lg"
              />
            </Link>
          </div>

          {/* Right: Quick Search + Saved Shortlist + Outlined Enquire CTA */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2">
            <Link
              to="/designs"
              aria-label="Search & browse all designs"
              className="hidden h-9 w-9 items-center justify-center rounded-md border border-transparent text-ink-muted transition-colors hover:border-gold-hairline hover:bg-white hover:text-maroon sm:inline-flex"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </Link>

            {shortlistedIds.length > 0 ? (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label={`Saved Designs (${shortlistedIds.length})`}
                className="relative inline-flex h-9 items-center gap-1 rounded-md border border-gold-hairline bg-white px-2.5 text-xs font-semibold text-ink transition-colors hover:border-gold hover:text-maroon"
              >
                <Bookmark className="h-3.5 w-3.5 fill-maroon text-maroon" aria-hidden="true" />
                <span className="text-[11px]">{shortlistedIds.length}</span>
              </button>
            ) : null}

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire on WhatsApp"
              onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
              className="inline-flex h-9 items-center gap-2 rounded-sm border border-gold-hairline bg-white px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink shadow-sm transition-colors duration-150 hover:border-gold hover:bg-ivory-surface hover:text-maroon sm:h-10 sm:px-4"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-maroon" aria-hidden="true" />
              <span className="hidden sm:inline">Enquire</span>
            </a>
          </div>
        </div>
      </div>

      {/* Tier 2: Slim Single-Line Desktop Navigation */}
      <nav
        aria-label="Primary navigation"
        className="hidden bg-ivory lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-8">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={[
                  'relative py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-150',
                  active ? 'text-maroon' : 'text-ink-muted hover:text-maroon',
                ].join(' ')}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={[
                    'absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gold transition-transform duration-200',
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
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-ink/50 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full w-full max-w-xs flex-col border-r border-gold/30 bg-ivory shadow-luxury-hover"
            >
              <div className="flex items-center justify-between border-b border-gold-hairline bg-white px-4 py-3.5">
                <BrandCrest brandName={settings.brandName} compact />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-hairline bg-ivory text-maroon transition-colors hover:border-gold"
                >
                  <MenuMorphIcon open />
                </button>
              </div>

              <nav aria-label="Mobile menu links" className="flex-1 overflow-y-auto px-4 py-4">
                <ul className="space-y-1">
                  {PRIMARY_NAV_ITEMS.map((item) => {
                    const active = isNavItemActive(item.to);
                    return (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={() => setMobileMenuOpen(false)}
                          className={[
                            'flex min-h-[44px] items-center justify-between rounded-md border px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.13em] transition-colors',
                            active
                              ? 'border-gold/60 bg-ivory-surface text-maroon'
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

                <div className="mt-5 border-t border-gold-hairline pt-4">
                  <div className="flex gap-4 text-xs text-ink-muted">
                    <Link
                      to="/privacy"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1 hover:text-maroon"
                    >
                      Privacy Policy
                    </Link>
                    <Link
                      to="/terms"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1 hover:text-maroon"
                    >
                      Terms &amp; Conditions
                    </Link>
                  </div>
                </div>
              </nav>

              <div className="border-t border-gold-hairline bg-white p-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Enquire on WhatsApp"
                  onClick={() => {
                    trackWhatsAppClick({ clickType: 'header_cta' });
                    setMobileMenuOpen(false);
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-whatsapp-emerald px-5 text-xs font-semibold uppercase tracking-[0.1em] text-white shadow-luxury transition-colors hover:bg-whatsapp-emerald-hover"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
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
