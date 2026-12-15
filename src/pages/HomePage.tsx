import { ArrowRight } from 'lucide-react';
import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { CatalogueErrorState } from '@/components/catalogue/CatalogueStates';
import { PageTransition } from '@/components/common/PageTransition';
import {
  StructuredData,
  buildLocalBusinessSchema,
} from '@/components/common/StructuredData';
import { HeroSection } from '@/components/home/HeroSection';
import { Button } from '@/components/ui/Button';
import { CategoryPill } from '@/components/ui/CategoryPill';
import { DesignCard } from '@/components/ui/DesignCard';
import {
  CategoryPillRowSkeleton,
  DesignGridSkeleton,
} from '@/components/ui/LoadingSkeleton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useSiteData } from '@/context/SiteDataContext';
import { setPageMeta } from '@/lib/seo';

const ShopTheLookSection = lazy(() =>
  import('@/components/home/ShopTheLookSection').then((m) => ({
    default: m.ShopTheLookSection,
  })),
);
const HowItWorksSection = lazy(() =>
  import('@/components/home/HowItWorksSection').then((m) => ({
    default: m.HowItWorksSection,
  })),
);
const TestimonialsSection = lazy(() =>
  import('@/components/home/TestimonialsSection').then((m) => ({
    default: m.TestimonialsSection,
  })),
);
const InstagramReelsSection = lazy(() =>
  import('@/components/home/InstagramReelsSection').then((m) => ({
    default: m.InstagramReelsSection,
  })),
);
const CustomDesignBanner = lazy(() =>
  import('@/components/home/CustomDesignBanner').then((m) => ({
    default: m.CustomDesignBanner,
  })),
);

export function HomePage() {
  const {
    settings,
    categories,
    designs,
    testimonials,
    reels,
    isLoading,
    error,
    retry,
  } = useSiteData();

  const [activeTab, setActiveTab] = useState<string>('featured');

  useEffect(() => {
    setPageMeta({
      title: 'HEMA BOUTIQUE — Traditional Maggam Work, Aari & Bridal Embroidery',
      description:
        'Explore handcrafted traditional Maggam work, Aari embroidery, and bespoke bridal blouse designs starting from ₹2,000 at HEMA BOUTIQUE. Order directly via WhatsApp.',
      canonicalPath: '/',
      image: settings.heroImage?.url,
      imageAlt: settings.heroImage?.alt,
    });
  }, [settings.heroImage?.url, settings.heroImage?.alt]);

  const localBusinessSchema = useMemo(
    () => buildLocalBusinessSchema(settings),
    [settings],
  );

  const sortedDesigns = useMemo(
    () => [...designs].sort((a, b) => a.displayOrder - b.displayOrder),
    [designs],
  );

  const activeCategories = useMemo(
    () =>
      [...categories]
        .filter((c) => c.isActive)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [categories],
  );

  const curatedDesigns = useMemo(() => {
    if (activeTab === 'featured') {
      const featured = sortedDesigns.filter((d) => d.isFeatured);
      return (featured.length > 0 ? featured : sortedDesigns).slice(0, 6);
    }
    if (activeTab === 'new') {
      const arrivals = sortedDesigns.filter((d) => d.isNewArrival);
      return (arrivals.length > 0 ? arrivals : sortedDesigns).slice(0, 6);
    }
    return sortedDesigns
      .filter((d) => d.category.slug === activeTab)
      .slice(0, 6);
  }, [activeTab, sortedDesigns]);

  const viewAllTo =
    activeTab === 'featured'
      ? '/designs?filter=featured'
      : activeTab === 'new'
        ? '/designs?filter=new'
        : `/designs?category=${encodeURIComponent(activeTab)}`;

  return (
    <PageTransition>
      <div>
        <StructuredData id="hema-local-business" data={localBusinessSchema} />

        {/* Band 1: Royal Maroon Editorial Hero */}
        <HeroSection settings={settings} />

        {/* Band 2: Curated Collection with Interactive Category Tabs */}
        <section
          aria-label="Curated Signature Collection"
          className="bg-ivory py-12 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Curated Bridal & Couture Picks"
              title="Signature Embroidery Collection"
              subtitle="Handcrafted Maggam, zardozi, and Aari compositions. Select a category or order any piece directly on WhatsApp."
            />

            {/* Interactive Category & Highlight Tabs */}
            <div className="mt-8">
              {isLoading ? (
                <CategoryPillRowSkeleton count={5} />
              ) : (
                <div
                  role="tablist"
                  aria-label="Filter curated collection"
                  className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
                >
                  <CategoryPill
                    label="Signature Picks"
                    tone="peach"
                    active={activeTab === 'featured'}
                    onClick={() => setActiveTab('featured')}
                  />
                  <CategoryPill
                    label="New Arrivals"
                    active={activeTab === 'new'}
                    onClick={() => setActiveTab('new')}
                  />
                  {activeCategories.map((cat) => (
                    <CategoryPill
                      key={cat.id}
                      label={cat.name}
                      active={activeTab === cat.slug}
                      onClick={() => setActiveTab(cat.slug)}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="mt-10">
              {isLoading ? (
                <DesignGridSkeleton count={3} />
              ) : error ? (
                <CatalogueErrorState
                  message={error}
                  onRetry={retry}
                  settings={settings}
                />
              ) : curatedDesigns.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {curatedDesigns.map((design) => (
                    <DesignCard key={design.id} design={design} settings={settings} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-sm text-ink-muted">
                  No designs found in this category yet. Explore all designs or enquire on WhatsApp.
                </p>
              )}
            </div>

            <div className="mt-10 flex justify-center">
              <Button
                to={viewAllTo}
                variant="outline"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                View Full Collection
              </Button>
            </div>
          </div>
        </section>

        {/* Band 3: Wonder-Style Interactive Motif Hotspot Showcase */}
        {!isLoading && !error && sortedDesigns.length > 0 ? (
          <Suspense fallback={<div className="h-64 bg-ivory-surface" aria-hidden="true" />}>
            <ShopTheLookSection designs={sortedDesigns} settings={settings} />
          </Suspense>
        ) : null}

        {/* Band 4: Craftsmanship & How Bespoke Ordering Works */}
        <Suspense fallback={<div className="h-48 bg-ivory-surface" aria-hidden="true" />}>
          <HowItWorksSection />
        </Suspense>

        {/* Band 4: Reels & Client Testimonials */}
        {(reels.length > 0 || testimonials.length > 0) ? (
          <Suspense fallback={<div className="h-48 bg-white" aria-hidden="true" />}>
            {reels.length > 0 ? (
              <InstagramReelsSection reels={reels} settings={settings} />
            ) : null}
            {testimonials.length > 0 ? (
              <TestimonialsSection testimonials={testimonials} />
            ) : null}
          </Suspense>
        ) : null}

        {/* Band 5: Bespoke Custom Order & Final WhatsApp Enquiry */}
        <div id="custom-order">
          <Suspense fallback={<div className="h-48 bg-maroon" aria-hidden="true" />}>
            <CustomDesignBanner settings={settings} />
          </Suspense>
        </div>
      </div>
    </PageTransition>
  );
}
