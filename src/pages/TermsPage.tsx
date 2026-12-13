import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PageTransition } from '@/components/common/PageTransition';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useSiteData } from '@/context/SiteDataContext';
import { resetPageMeta, setPageMeta } from '@/lib/seo';
import { getHeaderWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';

export function TermsPage() {
  const { settings } = useSiteData();

  useEffect(() => {
    setPageMeta({
      title: 'Terms & Conditions',
      description:
        'Terms & Conditions for HEMA BOUTIQUE custom Maggam & Aari embroidery orders, indicative pricing, fabric options, and crafting timelines.',
      canonicalPath: '/terms',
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
                    Terms &amp; Conditions
                  </span>
                </li>
              </ol>
            </nav>

            <SectionHeading
              as="h1"
              eyebrow="Bespoke Order Guidelines"
              title="Terms & Conditions"
              subtitle="Guidelines governing handcrafted Maggam & Aari commissions, fabric options, quotes, and timelines at HEMA BOUTIQUE."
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
              Draft Terms Notice — Review payment, shipping, and cancellation details before launch
            </div>

            <article className="rounded-md border border-[#E8DDD0] bg-white p-6 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                1. Handcrafted Made-to-Order Embroidery
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Every <strong className="font-semibold text-ink">HEMA BOUTIQUE</strong> design is crafted by hand to order. Subtle artisanal variations in bead placement, thread shading, and motif spacing are natural hallmarks of authentic Maggam and Aari needlework. Display colors may also vary slightly across screens and lighting conditions.
              </p>
            </article>

            <article className="rounded-md border border-[#E8DDD0] bg-white p-6 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                2. Indicative Pricing &amp; WhatsApp Quote Confirmation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Catalogue prices shown as &ldquo;Starting from ₹2,000+&rdquo;, &ldquo;Starts at...&rdquo;, or &ldquo;Price on Enquiry&rdquo; are indicative guidelines for standard sizing and motif coverage. Your final price depends on sleeve length, neckline intricacy, stone/zardozi density, and fabric option, and is confirmed directly on WhatsApp before crafting begins.
              </p>
            </article>

            <article className="rounded-md border border-[#E8DDD0] bg-white p-6 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                3. Fabric Sourcing Responsibilities
              </h2>
              <ul className="mt-3 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                <li>
                  <strong className="font-semibold text-ink">Customer-Provided Fabric:</strong> When you supply your own saree blouse piece or fabric, please ensure sufficient yardage and defect-free material before dispatch. We inspect incoming fabric prior to mounting it on the embroidery frame.
                </li>
                <li>
                  <strong className="font-semibold text-ink">Boutique-Arranged Fabric:</strong> When HEMA BOUTIQUE sources the raw silk, velvet, or organza fabric for you, fabric cost is included in the confirmed WhatsApp quote and shade-matched against the saree reference photographs you share.
                </li>
              </ul>
            </article>

            <article className="rounded-md border border-[#E8DDD0] bg-white p-6 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                4. Estimated Crafting &amp; Delivery Timelines
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Crafting timelines listed on individual design pages (typically 5–24 days depending on work density) are estimates from final design, measurement, and confirmation approval on WhatsApp. Please communicate wedding or muhurtham dates early so delivery schedules can be mutually agreed upon.
              </p>
            </article>

            <article className="rounded-md border border-[#E8DDD0] bg-white p-6 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                5. Custom Order Confirmation &amp; Care
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Because custom embroidery is tailored to specific measurements, fabric colors, and motif requests, custom orders cannot be modified once frame stitching is underway. Handcrafted Maggam and Aari work should be dry-cleaned only and stored carefully wrapped in soft muslin.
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
