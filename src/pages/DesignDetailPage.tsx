import { ArrowLeft, ChevronRight, MessageCircle, SearchX } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CatalogueErrorState } from '@/components/catalogue/CatalogueStates';
import { PageTransition } from '@/components/common/PageTransition';
import {
  StructuredData,
  buildDesignProductGraphSchema,
} from '@/components/common/StructuredData';
import {
  DesignGallery,
  type SilkShadeOption,
} from '@/components/design/DesignGallery';
import { DesignInfoPanel } from '@/components/design/DesignInfoPanel';
import { MobileStickyOrderBar } from '@/components/design/MobileStickyOrderBar';
import { Button } from '@/components/ui/Button';
import { DesignCard } from '@/components/ui/DesignCard';
import { DetailPageSkeleton } from '@/components/ui/LoadingSkeleton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useSiteData } from '@/context/SiteDataContext';
import { trackDesignView } from '@/lib/analytics';
import { formatDesignPrice } from '@/lib/format';
import { resetPageMeta, setPageMeta } from '@/lib/seo';
import { getHeaderWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';

export function DesignDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { settings, designs, isLoading, error, retry } = useSiteData();
  const [selectedShade, setSelectedShade] = useState<SilkShadeOption | null>(null);

  const allDesigns = useMemo(
    () => [...designs].sort((a, b) => a.displayOrder - b.displayOrder),
    [designs],
  );

  const design = useMemo(() => {
    if (!slug) return undefined;
    const normalized = slug.toLowerCase();
    return (
      allDesigns.find((item) => item.slug.toLowerCase() === normalized) ??
      allDesigns.find((item) => item.designId.toLowerCase() === normalized)
    );
  }, [allDesigns, slug]);

  const relatedDesigns = useMemo(() => {
    if (!design) return [];
    const sameCategory = allDesigns.filter(
      (item) => item.id !== design.id && item.category.slug === design.category.slug,
    );
    const featuredFallback = allDesigns.filter(
      (item) =>
        item.id !== design.id &&
        item.category.slug !== design.category.slug &&
        item.isFeatured,
    );
    const remainingFallback = allDesigns.filter(
      (item) =>
        item.id !== design.id &&
        item.category.slug !== design.category.slug &&
        !item.isFeatured,
    );

    return [...sameCategory, ...featuredFallback, ...remainingFallback].slice(0, 3);
  }, [allDesigns, design]);

  const productGraphSchema = useMemo(
    () => (design ? buildDesignProductGraphSchema(design, settings) : null),
    [design, settings],
  );

  // Dynamic page title, meta description, canonical & OG image
  useEffect(() => {
    if (design) {
      const priceSnippet = formatDesignPrice(design);
      const baseDesc =
        design.description ||
        `Handcrafted ${design.category.name} design by HEMA BOUTIQUE.`;
      setPageMeta({
        title: `${design.title} (${design.designId}) — ${design.category.name}`,
        description: `${baseDesc} ${priceSnippet}. Order custom embroidery directly on WhatsApp.`,
        canonicalPath: `/designs/${design.slug}`,
        image: design.images[0]?.url,
        imageAlt: design.images[0]?.alt || `${design.title} (${design.designId})`,
        type: 'product',
      });
    } else if (!isLoading) {
      setPageMeta({
        title: 'Design Not Found',
        description:
          'Explore handcrafted Maggam work, Aari embroidery, and bridal blouse designs from HEMA BOUTIQUE.',
        canonicalPath: '/designs',
        noIndex: true,
      });
    }

    return () => {
      resetPageMeta();
    };
  }, [design, isLoading]);

  // Track design view engagement event once per visited design
  useEffect(() => {
    if (!design || isLoading) return;
    const timerId = window.setTimeout(() => {
      trackDesignView({
        designId: design.designId,
        designName: design.title,
        categoryName: design.category.name,
      });
    }, 0);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [design, isLoading]);

  if (isLoading) {
    return (
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DetailPageSkeleton />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <CatalogueErrorState message={error} onRetry={retry} settings={settings} />
        </div>
      </section>
    );
  }

  if (!design) {
    return (
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <div className="rounded-md border border-gold-hairline bg-white px-6 py-12 shadow-luxury sm:px-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-ivory-surface text-maroon">
              <SearchX className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Design Not Found
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              We Couldn&apos;t Locate That Design
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              The design link you followed may have changed or is no longer listed. Browse our signature Maggam &amp; Aari catalogue or message us directly on WhatsApp.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                to="/designs"
                variant="maroon"
                leftIcon={<ArrowLeft className="h-4 w-4 text-gold-light" aria-hidden="true" />}
              >
                Browse All Designs
              </Button>
              <Button
                href={getHeaderWhatsAppHref(settings)}
                target="_blank"
                rel="noopener noreferrer"
                variant="emerald"
                leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                onClick={() => trackWhatsAppClick({ clickType: 'header_cta' })}
              >
                Enquire on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <PageTransition>
      <div>
        <StructuredData id="hema-design-product" data={productGraphSchema} />
      {/* Breadcrumb Bar */}
      <section className="border-b border-gold-hairline bg-ivory-surface py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-maroon">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-gold" />
              </li>
              <li>
                <Link to="/designs" className="transition-colors hover:text-maroon">
                  Signature Designs
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-gold" />
              </li>
              <li>
                <Link
                  to={`/designs?category=${design.category.slug}`}
                  className="transition-colors hover:text-maroon"
                >
                  {design.category.name}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-gold" />
              </li>
              <li className="min-w-0 truncate">
                <span aria-current="page" className="text-maroon">
                  {design.title}
                </span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Main Detail Layout */}
      <section
        aria-label={`${design.title} details`}
        className="bg-ivory py-8 sm:py-12 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <DesignGallery
                key={design.id}
                images={design.images}
                title={design.title}
                isFeatured={design.isFeatured}
                isNewArrival={design.isNewArrival}
                isPlaceholder={design.isPlaceholder}
                selectedShade={selectedShade}
              />
            </div>

            <div className="lg:col-span-6">
              <DesignInfoPanel
                design={design}
                settings={settings}
                selectedShade={selectedShade}
                onSelectShade={setSelectedShade}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Designs */}
      {relatedDesigns.length > 0 ? (
        <section
          aria-label="Related Signature Designs"
          className="border-t border-gold-hairline bg-white py-14 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="You May Also Love"
              title="Related Signature Designs"
              subtitle={`Explore more handcrafted pieces curated alongside ${design.category.name}.`}
            />

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedDesigns.map((related) => (
                <DesignCard
                  key={related.id}
                  design={related}
                  settings={settings}
                />
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <Button to="/designs" variant="outline" size="lg">
                Browse Full Signature Collection
              </Button>
            </div>
          </div>
        </section>
      ) : null}

      {/* Mobile Fixed Sticky Order CTA Bar */}
      <MobileStickyOrderBar
        design={design}
        settings={settings}
        selectedShadeLabel={selectedShade?.label}
      />
      </div>
    </PageTransition>
  );
}
