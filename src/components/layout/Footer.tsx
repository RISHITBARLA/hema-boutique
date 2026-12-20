import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandCrest } from '@/components/common/BrandCrest';
import { useSiteData } from '@/context/SiteDataContext';
import { getHeaderWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';
import type { SiteSettings } from '@/types';

interface FooterProps {
  settings?: SiteSettings;
}

export function Footer({ settings: settingsOverride }: FooterProps) {
  const { settings: siteSettings } = useSiteData();
  const settings = settingsOverride ?? siteSettings;
  const currentYear = new Date().getFullYear();
  const whatsappHref = getHeaderWhatsAppHref(settings);
  const cleanEmail = settings.contactEmail.replace(/\s*\(Placeholder\)\s*/i, '').trim();

  return (
    <footer className="border-t border-gold/40 bg-maroon text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              to="/"
              aria-label={`${settings.brandName} Home`}
              className="inline-block rounded-md transition-opacity hover:opacity-90"
            >
              <BrandCrest brandName={settings.brandName} tone="dark" size="footer" />
            </Link>
            <p className="text-sm leading-relaxed text-ivory/85">
              Handcrafted Maggam work, intricate Aari embroidery, and bespoke bridal blouse couture crafted to order for every celebration.
            </p>
            <p className="text-xs uppercase tracking-[0.14em] text-gold-light/90">
              Custom Orders • Personal WhatsApp Consultation
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-[0.06em] text-gold-light">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
              <li>
                <Link to="/designs" className="inline-block py-1 transition-colors hover:text-gold-light">
                  Collection
                </Link>
              </li>
              <li>
                <Link to="/designs?category=bridal-collection" className="inline-block py-1 transition-colors hover:text-gold-light">
                  Bridal Couture
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="inline-block py-1 transition-colors hover:text-gold-light">
                  Lookbook Gallery
                </Link>
              </li>
              <li>
                <Link to="/#custom-order" className="inline-block py-1 transition-colors hover:text-gold-light">
                  Custom Orders
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-block py-1 transition-colors hover:text-gold-light">
                  About HEMA BOUTIQUE
                </Link>
              </li>
            </ul>
          </div>

          {/* Ordering & Legal Column */}
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-[0.06em] text-gold-light">
              Craft &amp; Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick({ clickType: 'footer_cta' })}
                  className="inline-flex items-center gap-2 py-0.5 transition-colors hover:text-gold-light"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li>
                <Link to="/privacy" className="inline-block py-0.5 transition-colors hover:text-gold-light">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="inline-block py-0.5 transition-colors hover:text-gold-light">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Atelier Contact Column */}
          <div>
            <h3 className="font-serif text-lg font-semibold tracking-[0.06em] text-gold-light">
              Atelier &amp; Social
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-ivory/85">
              <li>
                <Link
                  to="/about#location"
                  className="group flex items-start gap-2.5 transition-colors hover:text-gold-light"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                  <span>{settings.address}</span>
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${cleanEmail}`}
                  className="flex items-start gap-2.5 transition-colors hover:text-gold-light"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                  <span className="break-all">{settings.contactEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold-light"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0 text-gold-light"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <span>{settings.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold/25 pt-6 text-center text-xs text-ivory/75 md:flex-row">
          <p>&copy; {currentYear} {settings.brandName}. All rights reserved.</p>
          <p>Bespoke Maggam &amp; Aari Embroidery • Ordered Directly via WhatsApp</p>
        </div>
        <div className="mt-6 flex justify-center pb-5">
          <a
            href="https://aivontraa.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light sm:gap-4"
          >
            <img
              src="/brand/aivontraa.png"
              alt=""
              width="540"
              height="270"
              loading="lazy"
              className="w-24 shrink-0 brightness-0 invert opacity-90 transition-opacity group-hover:opacity-100 sm:w-28"
            />
            <span className="border-l border-gold/40 pl-3 sm:pl-4">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                Developed by
              </span>
              <span className="mt-1 block text-balance text-xs font-medium leading-relaxed text-ivory/90 transition-colors group-hover:text-gold-light sm:text-sm">
                Aivontraa Automation Private Limited
              </span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
