import { ChevronRight } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useSiteData } from '@/context/SiteDataContext';
import { resetPageMeta, setPageMeta } from '@/lib/seo';
import { getHeaderWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';

export function PrivacyPage() {
  const { settings } = useSiteData();

  useEffect(() => {
    setPageMeta({
      title: 'Privacy Policy',
      description:
        'Privacy Policy for HEMA BOUTIQUE covering WhatsApp consultations, Google Analytics 4 usage metrics, and zero on-site account or payment collection.',
      canonicalPath: '/privacy',
    });
    return () => resetPageMeta();
  }, []);

  return (
    <div>
      <section className="border-b border-gold-hairline bg-ivory-surface py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex justify-center">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-maroon">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-gold" />
              </li>
              <li>
                <span aria-current="page" className="text-maroon">
                  Privacy Policy
                </span>
              </li>
            </ol>
          </nav>

          <SectionHeading
            as="h1"
            eyebrow="Policies & Transparency"
            title="Privacy Policy"
            subtitle="How HEMA BOUTIQUE respects your privacy while browsing our catalogue and reaching out over WhatsApp."
          />
        </div>
      </section>

      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <article className="space-y-8 rounded-sm border border-gold-hairline bg-white p-6 text-sm leading-relaxed text-ink-muted shadow-luxury sm:p-10 sm:text-base">
            <p className="rounded-sm border border-gold-hairline bg-ivory-surface px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-ink">
              Draft Policy Notice — Review and confirm effective date &amp; contact details before public launch
            </p>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                1. No On-Site Accounts, Passwords, or Payment Processing
              </h2>
              <p>
                <strong className="font-semibold text-ink">HEMA BOUTIQUE</strong> operates as an informational boutique showcase and custom enquiry website. We do not offer customer user registration, store customer passwords, operate a shopping cart, or collect credit card, UPI, or bank payment information on this website.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                2. WhatsApp Enquiries &amp; Meta Policies
              </h2>
              <p>
                When you click an &ldquo;Order on WhatsApp&rdquo;, &ldquo;Enquire on WhatsApp&rdquo;, or &ldquo;Chat on WhatsApp&rdquo; link, you are redirected out of our website to WhatsApp (operated by Meta Platforms). Any phone numbers, design preferences, measurements, or custom reference photographs you share inside WhatsApp are governed by WhatsApp&apos;s own privacy policy and terms of service, and are used by HEMA BOUTIQUE solely to provide custom embroidery quotes and fulfill your bespoke order.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                3. Google Analytics 4 (Aggregate Usage Analytics)
              </h2>
              <p>
                This website uses Google Analytics 4 (GA4) to understand aggregate visitor traffic—such as which pages and embroidery categories are viewed most frequently and how often WhatsApp enquiry buttons are clicked (tracked as anonymous click events, not confirmed orders). GA4 may set first-party analytics cookies in your browser in accordance with Google&apos;s privacy framework. You can disable cookies in your browser settings at any time.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                4. External Social Links &amp; Content Delivery
              </h2>
              <p>
                Our site includes links to our official Instagram profile and loads design photography from our content delivery network. Following external links takes you to third-party platforms with their own privacy practices.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                5. Privacy Questions &amp; Contact
              </h2>
              <p>
                If you have questions regarding this policy or wish to update or remove details shared during a custom enquiry, please reach out to us at{' '}
                <span className="font-medium text-ink">{settings.contactEmail}</span> or message us on WhatsApp.
              </p>
            </section>

            <div className="flex flex-wrap gap-3 border-t border-gold-hairline pt-6">
              <Button to="/designs" variant="outline">
                Browse Designs
              </Button>
              <Button
                href={getHeaderWhatsAppHref(settings)}
                target="_blank"
                rel="noopener noreferrer"
                variant="maroon"
                onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
              >
                Contact on WhatsApp
              </Button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
