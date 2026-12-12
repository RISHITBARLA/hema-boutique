import { ChevronRight } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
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
        </div>
      </section>

      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <article className="space-y-8 rounded-sm border border-gold-hairline bg-white p-6 text-sm leading-relaxed text-ink-muted shadow-luxury sm:p-10 sm:text-base">
            <p className="rounded-sm border border-gold-hairline bg-ivory-surface px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-ink">
              Draft Terms Notice — Review payment, shipping, and cancellation details before launch
            </p>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                1. Handcrafted Made-to-Order Embroidery
              </h2>
              <p>
                Every <strong className="font-semibold text-ink">HEMA BOUTIQUE</strong> design is crafted by hand to order. Subtle artisanal variations in bead placement, thread shading, and motif spacing are natural hallmarks of authentic Maggam and Aari needlework. Display colors may also vary slightly across screens and lighting conditions.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                2. Indicative Pricing &amp; WhatsApp Quote Confirmation
              </h2>
              <p>
                Catalogue prices shown as &ldquo;Starting from ₹2,000+&rdquo;, &ldquo;Starts at...&rdquo;, or &ldquo;Price on Enquiry&rdquo; are indicative guidelines for standard sizing and motif coverage. Your final price depends on sleeve length, neckline intricacy, stone/zardozi density, and fabric option, and is confirmed directly on WhatsApp before crafting begins.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                3. Fabric Sourcing Responsibilities
              </h2>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-ink">Customer-Provided Fabric:</strong> When you supply your own saree blouse piece or fabric, please ensure sufficient yardage and defect-free material before dispatch. We inspect incoming fabric prior to mounting it on the embroidery frame.
                </li>
                <li>
                  <strong className="font-semibold text-ink">Boutique-Arranged Fabric:</strong> When HEMA BOUTIQUE sources the raw silk, velvet, or organza fabric for you, fabric cost is included in the confirmed WhatsApp quote and shade-matched against the saree reference photographs you share.
                </li>
              </ul>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                4. Estimated Crafting &amp; Delivery Timelines
              </h2>
              <p>
                Crafting timelines listed on individual design pages (typically 5–24 days depending on work density) are estimates from final design, measurement, and confirmation approval on WhatsApp. Please communicate wedding or muhurtham dates early so delivery schedules can be mutually agreed upon.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                5. Custom Order Confirmation &amp; Care
              </h2>
              <p>
                Because custom embroidery is tailored to specific measurements, fabric colors, and motif requests, custom orders cannot be modified once frame stitching is underway. Handcrafted Maggam and Aari work should be dry-cleaned only and stored carefully wrapped in soft muslin.
              </p>
            </section>

            <div className="flex flex-wrap gap-3 border-t border-gold-hairline pt-6">
              <Button to="/about" variant="outline">
                Read FAQs &amp; Process
              </Button>
              <Button
                href={getHeaderWhatsAppHref(settings)}
                target="_blank"
                rel="noopener noreferrer"
                variant="maroon"
                onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
              >
                Ask a Question on WhatsApp
              </Button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
