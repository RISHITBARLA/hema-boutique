import { ChevronRight, Menu, MessageCircle, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnnouncementBar } from '@/components/common/AnnouncementBar';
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

function Monogram({ className }: { className: string }) {
  return (
    <img
      src="/brand/hemaas-monogram.svg"
      alt=""
      width={858}
      height={568}
      className={className}
    />
  );
}

export function Header({ settings: settingsOverride }: HeaderProps) {
  const { settings: siteSettings } = useSiteData();
  const settings = settingsOverride ?? siteSettings;
  const menuRef = useRef<HTMLDialogElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const whatsappHref = getHeaderWhatsAppHref(settings);

  // Hysteresis scroll listener prevents sticky-header height flicker
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (!prev && y > 110) return true;
        if (prev && y < 40) return false;
        return prev;
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!mobileMenuOpen || !menu) return;

    // A modal dialog stays in the browser's top layer, independent of the sticky header.
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileMenuOpen(false);
    };
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    menu.showModal();
    desktop.addEventListener('change', closeOnDesktop);

    return () => {
      desktop.removeEventListener('change', closeOnDesktop);
      root.style.overflow = previousOverflow;
      menu.close();
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-30 bg-ivory">
      <AnnouncementBar text={settings.announcementText} />

      <div className="border-b border-gold-hairline">
        {/* Equal outer columns keep the signature centered regardless of the controls. */}
        <div
          className={[
            'mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-2 motion-safe:transition-[padding] sm:px-6 lg:px-8',
            scrolled ? 'py-1.5' : 'py-3 lg:py-3.5',
          ].join(' ')}
        >
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="flex h-11 w-11 items-center justify-center rounded-sm text-maroon hover:bg-ivory-surface lg:hidden"
          >
            <Menu strokeWidth={1.5} aria-hidden="true" />
          </button>
          <Monogram
            className={`hidden h-auto motion-safe:transition-[width] lg:block ${scrolled ? 'w-16' : 'w-[104px]'}`}
          />

          <Link
            to="/"
            aria-label="Hemaas Boutique home"
            className={[
              'flex min-h-11 max-w-[calc(100vw-7rem)] items-center rounded-sm motion-safe:transition-[width]',
              scrolled ? 'w-[164px] lg:w-[184px]' : 'w-[230px] sm:w-[270px] lg:w-[310px]',
            ].join(' ')}
          >
            <img
              src="/brand/hemaas-wordmark.svg"
              alt="Hemaas Boutique"
              width={1120}
              height={336}
              className="h-auto w-full"
            />
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
            onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
            className="inline-flex h-11 w-11 items-center justify-center gap-2 justify-self-end rounded-sm text-maroon transition-colors hover:bg-ivory-surface sm:w-auto sm:border sm:border-maroon/40 sm:px-4 sm:hover:bg-maroon sm:hover:text-ivory"
          >
            <MessageCircle className="h-[22px] w-[22px] sm:h-4 sm:w-4" strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden text-[11px] font-semibold uppercase tracking-[0.12em] sm:inline">Enquire</span>
          </a>
        </div>
      </div>

      <nav
        aria-label="Primary navigation"
        className="hidden border-b border-gold-hairline bg-ivory lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-12 px-8">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={[
                  'group relative py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-200',
                  active ? 'text-maroon' : 'text-ink hover:text-maroon',
                ].join(' ')}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={[
                    'absolute bottom-0 left-0 right-0 h-[2px] bg-gold transition-transform duration-200',
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100',
                  ].join(' ')}
                />
              </Link>
            );
          })}
        </div>
      </nav>

      <dialog
        ref={menuRef}
        id="mobile-navigation-drawer"
        aria-label="Mobile navigation"
        onCancel={() => setMobileMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setMobileMenuOpen(false);
        }}
        className="fixed inset-0 m-0 h-screen max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 backdrop:bg-ink/50 supports-[height:100dvh]:h-dvh"
      >
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="grid h-full w-full max-w-md grid-rows-[auto_minmax(0,1fr)_auto] bg-ivory text-ink shadow-luxury-hover landscape:max-w-lg"
          >
            <div className="flex items-center justify-between border-b border-gold-hairline px-6 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
              <Monogram className="h-auto w-20" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-sm text-maroon hover:bg-ivory-surface"
              >
                <X strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile menu links"
              className="overflow-y-auto overscroll-contain px-6 py-2"
            >
              <ul className="grid gap-x-6 [@media(max-height:500px)_and_(min-width:500px)]:grid-cols-2">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const active = isNavItemActive(item.to);
                  return (
                    <li key={item.to} className="border-b border-gold-hairline/70">
                      <Link
                        to={item.to}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex min-h-12 items-center justify-between gap-2 py-2 font-serif text-2xl font-semibold leading-tight text-maroon hover:text-maroon-hover [@media(min-height:640px)]:min-h-14 [@media(min-height:640px)]:text-[1.625rem]"
                      >
                        {item.label}
                        {active ? (
                          <span className="h-2 w-2 rotate-45 bg-gold" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5">
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Policies &amp; Care
                </p>
                <Link
                  to="/privacy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center text-base hover:text-maroon"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/terms"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center text-base hover:text-maroon"
                >
                  Terms &amp; Conditions
                </Link>
              </div>

              <p className="my-4 border-t border-gold-hairline pt-5 text-pretty text-sm leading-relaxed text-ink-muted">
                Send us your blouse fabric or ask us to source it for you.
              </p>
            </nav>

            <div className="border-t border-gold-hairline px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackWhatsAppClick({ clickType: 'header_cta' });
                  setMobileMenuOpen(false);
                }}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-maroon px-3 py-3 text-center text-base font-semibold text-ivory hover:bg-maroon-hover"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </dialog>
    </header>
  );
}
