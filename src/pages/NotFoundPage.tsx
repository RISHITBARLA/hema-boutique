import { ArrowLeft, MessageCircle, SearchX } from 'lucide-react';
import { useEffect } from 'react';
import { PageTransition } from '@/components/common/PageTransition';
import { Button } from '@/components/ui/Button';
import { useSiteData } from '@/context/SiteDataContext';
import { resetPageMeta, setPageMeta } from '@/lib/seo';
import { getHeaderWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';

export function NotFoundPage() {
  const { settings } = useSiteData();

  useEffect(() => {
    setPageMeta({
      title: 'Page Not Found',
      description:
        'The requested page could not be found on HEMA BOUTIQUE. Browse our signature Maggam and Aari collections.',
      canonicalPath: '/404',
      noIndex: true,
    });
    return () => resetPageMeta();
  }, []);

  return (
    <PageTransition>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <div className="rounded-md border border-[#E8DDD0] bg-white px-6 py-12 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-ivory-surface text-maroon">
            <SearchX className="h-6 w-6" aria-hidden="true" />
          </div>

          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            404 • Page Not Found
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            This Page Is Not in Our Collection
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            The link you followed may be outdated or moved. Explore our signature Maggam &amp; Aari designs or reach out to HEMA BOUTIQUE directly on WhatsApp.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              to="/"
              variant="maroon"
              leftIcon={<ArrowLeft className="h-4 w-4 text-gold-light" aria-hidden="true" />}
            >
              Return Home
            </Button>
            <Button to="/designs" variant="gold">
              Browse Signature Designs
            </Button>
            <Button
              href={getHeaderWhatsAppHref(settings)}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              leftIcon={<MessageCircle className="h-4 w-4 text-whatsapp-emerald" aria-hidden="true" />}
              onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
            >
              WhatsApp Us
            </Button>
          </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
