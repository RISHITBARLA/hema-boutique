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
  { label: 'Home', to: '/' },
  { label: 'Signature Designs', to: '/designs' },
  { label: 'Bridal Collection', to: '/designs?category=bridal-collection' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Reels', to: '/#reels' },
  { label: 'About Us', to: '/about' },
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
      <motion.span
        animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute h-[1.5px] w-4 rounded-full bg-maroon"
      />
      <motion.span
        animate={
          open
            ? { opacity: 0, scale: 0.4 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.16 }}
        className="h-1.5 w-1.5 rotate-45 bg-[#C9A24B]"
      />
      <motion.span
        animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute h-[1.5px] w-4 rounded-full bg-maroon"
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

      {/* Tier 1: Brand Bar (Custom Menu Pill + Stacked Crest + Refined WhatsApp CTA) */}
      <div className="border-b border-[#E8DDD0]">
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:grid-cols-3 lg:px-8 lg:py-3.5">
          {/* Left: Animated Menu Pill Trigger (<lg) / Desktop Atelier Tag */}
          <div className="flex items-center justify-start">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#C9A24B]/55 bg-white px-3.5 text-ink shadow-[0_4px_16px_-6px_rgba(74,14,23,0.14)] transition-colors hover:border-[#C9A24B] hover:bg-[#FAF6F0] lg:hidden"
            >
              <MenuMorphIcon open={mobileMenuOpen} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                {mobileMenuOpen ? 'Close' : 'Menu'}
              </span>
            </motion.button>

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
              <BrandCrest brandName={settings.brandName} layout="stacked" />
            </Link>
          </div>

          {/* Right: Refined Header WhatsApp CTA */}
          <div className="flex items-center justify-end">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
              className="inline-flex h-9 items-center gap-2 rounded-md border border-[#C9A24B]/50 bg-maroon px-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory shadow-[0_4px_14px_-4px_rgba(74,14,23,0.28)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-maroon-hover sm:h-10 sm:px-4"
            >
              <MessageCircle className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span className="hidden sm:inline">Enquire</span>
              <span className="sr-only sm:hidden">Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Tier 2: Centered Luxury Navigation (Desktop) */}
      <nav
        aria-label="Primary navigation"
        className="hidden border-b border-[#E8DDD0] bg-ivory lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-8 xl:gap-8">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={[
                  'relative py-3 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200',
                  active ? 'text-maroon' : 'text-ink-muted hover:text-maroon',
                ].join(' ')}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C9A24B]"
                  />
                ) : null}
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
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="relative flex h-full w-full max-w-xs flex-col border-r border-[#C9A24B]/30 bg-ivory shadow-[0_16px_48px_-12px_rgba(43,20,23,0.3)]"
            >
              <div className="flex items-center justify-between border-b border-[#E8DDD0] px-5 py-4">
                <BrandCrest brandName={settings.brandName} compact showSubtitle />
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24B]/45 bg-white text-maroon shadow-sm transition-colors hover:border-[#C9A24B] hover:bg-ivory-surface"
                >
                  <MenuMorphIcon open />
                </motion.button>
              </div>

              <nav aria-label="Mobile menu links" className="flex-1 overflow-y-auto px-5 py-6">
                <ul className="space-y-1.5">
                  {PRIMARY_NAV_ITEMS.map((item, idx) => {
                    const active = isNavItemActive(item.to);
                    return (
                      <motion.li
                        key={item.to}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.04 + idx * 0.035,
                          duration: 0.2,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Link
                          to={item.to}
                          onClick={() => setMobileMenuOpen(false)}
                          className={[
                            'flex items-center justify-between rounded-md border px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-colors',
                            active
                              ? 'border-[#C9A24B]/60 bg-[#FDF0E6] text-maroon shadow-[0_2px_12px_-4px_rgba(74,14,23,0.12)]'
                              : 'border-transparent text-ink hover:border-[#E8DDD0] hover:bg-white',
                          ].join(' ')}
                        >
                          <span>{item.label}</span>
                          <span
                            className={[
                              'h-1.5 w-1.5 rotate-45',
                              active ? 'bg-maroon' : 'bg-[#C9A24B]',
                            ].join(' ')}
                            aria-hidden="true"
                          />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>

                <div className="mt-6 border-t border-[#E8DDD0] pt-6">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    Policies &amp; Care
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <Link
                        to="/privacy"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1 text-ink-muted transition-colors hover:text-maroon"
                      >
                        Privacy Policy
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/terms"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1 text-ink-muted transition-colors hover:text-maroon"
                      >
                        Terms &amp; Conditions
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 rounded-md border border-[#E8DDD0] bg-ivory-surface p-4 text-xs leading-relaxed text-ink-muted shadow-[0_4px_20px_-8px_rgba(74,14,23,0.08)]">
                  <p className="font-semibold uppercase tracking-[0.12em] text-maroon">
                    Two Flexible Fabric Options
                  </p>
                  <p className="mt-1.5">
                    Send your own blouse fabric or ask HEMA BOUTIQUE to arrange the fabric and craft the complete piece.
                  </p>
                </div>
              </nav>

              <div className="flex justify-center border-t border-[#E8DDD0] bg-white px-5 py-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackWhatsAppClick({ clickType: 'header_cta' });
                    setMobileMenuOpen(false);
                  }}
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-[#C9A24B]/50 bg-maroon px-6 text-xs font-semibold uppercase tracking-[0.12em] text-ivory shadow-[0_4px_16px_-4px_rgba(74,14,23,0.28)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-maroon-hover"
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
