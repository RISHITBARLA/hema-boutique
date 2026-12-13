import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PageTransition } from '@/components/common/PageTransition';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useSiteData } from '@/context/SiteDataContext';
import { resetPageMeta, setPageMeta } from '@/lib/seo';
import { getHeaderWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';

const PRIVACY_SECTIONS = [
  {
    title: '1. No On-Site Accounts, Passwords, or Payment Processing',
    body: 'HEMA BOUTIQUE operates as an informational boutique showcase and custom enquiry website. We do not offer customer user registration, store customer passwords, operate a shopping cart, or collect credit card, UPI, or bank payment information on this website.',
  },
  {
    title: '2. WhatsApp Enquiries & Meta Policies',
    body: "When you click an \"Order on WhatsApp\", \"Enquire on WhatsApp\", or \"WhatsApp\" link, you are redirected out of our website to WhatsApp (operated by Meta Platforms). Any phone numbers, design preferences, measurements, or custom reference photographs you share inside WhatsApp are governed by WhatsApp's own privacy policy and terms of service, and are used by HEMA BOUTIQUE solely to provide custom embroidery quotes and fulfill your bespoke order.",
  },
  {
    title: '3. Google Analytics 4 (Aggregate Usage Analytics)',
    body: "This website uses Google Analytics 4 (GA4) to understand aggregate visitor traffic—such as which pages and embroidery categories are viewed most frequently and how often WhatsApp enquiry buttons are clicked (tracked as anonymous click events, not confirmed orders). GA4 may set first-party analytics cookies in your browser in accordance with Google's privacy framework. You can disable cookies in your browser settings at any time.",
  },
  {
    title: '4. External Social Links & Content Delivery',
    body: 'Our site includes links to our official Instagram profile and loads design photography from our content delivery network. Following external links takes you to third-party platforms with their own privacy practices.',
  },
];

export function PrivacyPage() {
  const { settings } = useSiteData();
  const cleanEmail = settings.contactEmail.replace(/\s*\(Placeholder\)\s*/i, '').trim();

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
    <PageTransition>
      <div>
        <section className="border-b border-[#E8DDD0] bg-ivory-surface py-10 sm:py-14">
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

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button
                to="/"
                variant="outline"
                size="sm"
                leftIcon={<ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Back to Home
              </Button>
              <Button
                to="/designs"
                variant="maroon"
                size="sm"
                rightIcon={<ArrowRight className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />}
              >
                Explore Designs
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-ivory py-12 sm:py-16">
          <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
            <div className="rounded-md border border-[#C9A24B]/30 bg-ivory-surface px-5 py-3 text-center text-xs font-medium uppercase tracking-[0.12em] text-ink shadow-[0_4px_20px_-8px_rgba(74,14,23,0.06)]">
              Draft Policy Notice — Review and confirm effective date &amp; contact details before public launch
            </div>

            {PRIVACY_SECTIONS.map((section) => (
              <article
                key={section.title}
                className="rounded-md border border-[#E8DDD0] bg-white p-6 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:p-8"
              >
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {section.body}
                </p>
              </article>
            ))}

            <article className="rounded-md border border-[#E8DDD0] bg-white p-6 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                5. Privacy Questions &amp; Contact
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                If you have questions regarding this policy or wish to update or remove details shared during a custom enquiry, please reach out to us at{' '}
                <a
                  href={`mailto:${cleanEmail}`}
                  className="font-medium text-maroon underline decoration-[#C9A24B]/60 underline-offset-4 hover:text-maroon-hover"
                >
                  {settings.contactEmail}
                </a>{' '}
                or message us directly on WhatsApp.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E8DDD0] pt-6">
                <Button
                  to="/"
                  variant="outline"
                  leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                >
                  Back to Home
                </Button>
                <Button
                  to="/designs"
                  variant="maroon"
                  rightIcon={<ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />}
                >
                  Explore Designs
                </Button>
                <Button
                  href={getHeaderWhatsAppHref(settings)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="emerald"
                  onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
                >
                  Enquire on WhatsApp
                </Button>
              </div>
            </article>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
