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

  const [activeTab, setActiveTab] = useState<string>('all');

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

  const heroPreviewDesigns = useMemo(() => {
    const featured = sortedDesigns.filter((d) => d.isFeatured);
    return (featured.length >= 2 ? featured : sortedDesigns).slice(0, 2);
  }, [sortedDesigns]);

  const curatedDesigns = useMemo(() => {
    if (activeTab === 'all') {
      return sortedDesigns.slice(0, 8);
    }
    if (activeTab === 'featured') {
      const featured = sortedDesigns.filter((d) => d.isFeatured);
      return (featured.length > 0 ? featured : sortedDesigns).slice(0, 8);
    }
    if (activeTab === 'new') {
      const arrivals = sortedDesigns.filter((d) => d.isNewArrival);
      return (arrivals.length > 0 ? arrivals : sortedDesigns).slice(0, 8);
    }
    return sortedDesigns
      .filter((d) => d.category.slug === activeTab)
      .slice(0, 8);
  }, [activeTab, sortedDesigns]);

  const viewAllTo =
    activeTab === 'all'
      ? '/designs'
      : activeTab === 'featured'
        ? '/designs?filter=featured'
        : activeTab === 'new'
          ? '/designs?filter=new'
          : `/designs?category=${encodeURIComponent(activeTab)}`;

  return (
    <PageTransition>
      <div>
        <StructuredData id="hema-local-business" data={localBusinessSchema} />

        {/* Band 1: Compact Visual Trio Hero + Instant Search */}
        <HeroSection
          settings={settings}
          previewDesigns={heroPreviewDesigns}
        />

        {/* Band 2: Immediate Product Discovery Grid (Visible Above the Fold!) */}
        <section
          aria-label="Signature Embroidery Designs"
          className="bg-ivory py-7 sm:py-10 lg:py-12"
        >
          <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-maroon sm:text-[11px]">
                  Tap Any Design to Zoom or Order on WhatsApp
                </p>
                <h2 className="mt-0.5 font-serif text-2xl font-semibold text-ink sm:text-3xl">
                  Handcrafted Embroidery Designs
                </h2>
              </div>

              <Button
                to={viewAllTo}
                variant="outline"
                size="sm"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                className="hidden sm:inline-flex"
              >
                See All ({sortedDesigns.length})
              </Button>
            </div>

            {/* Single-Row Scrollable Category Chips */}
            <div className="mt-4">
              {isLoading ? (
                <CategoryPillRowSkeleton count={5} />
              ) : (
                <div
                  role="tablist"
                  aria-label="Filter designs by category"
                  className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
                >
                  <CategoryPill
                    label="All Designs"
                    tone="peach"
                    count={sortedDesigns.length}
                    active={activeTab === 'all'}
                    onClick={() => setActiveTab('all')}
                  />
                  <CategoryPill
                    label="Signature"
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

            {/* 2-Column Mobile / 4-Column Desktop Addictive Photo Grid */}
            <div className="mt-5">
              {isLoading ? (
                <DesignGridSkeleton count={4} />
              ) : error ? (
                <CatalogueErrorState
                  message={error}
                  onRetry={retry}
                  settings={settings}
                />
              ) : curatedDesigns.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                  {curatedDesigns.map((design) => (
                    <DesignCard key={design.id} design={design} settings={settings} />
                  ))}
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-ink-muted">
                  No designs found in this category yet. Tap &ldquo;All Designs&rdquo; or enquire on WhatsApp.
                </p>
              )}
            </div>

            <div className="mt-7 flex justify-center">
              <Button
                to={viewAllTo}
                variant="maroon"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />}
              >
                Explore All {sortedDesigns.length} Designs
              </Button>
            </div>
          </div>
        </section>

        {/* Band 3: Reels & Short Videos (Visual Movement Keeps Users Scrolling) */}
        {reels.length > 0 ? (
          <Suspense fallback={<div className="h-48 bg-white" aria-hidden="true" />}>
            <InstagramReelsSection reels={reels} settings={settings} />
          </Suspense>
        ) : null}

        {/* Band 4: Interactive Hotspot Motif Spotlight */}
        {!isLoading && !error && sortedDesigns.length > 0 ? (
          <Suspense fallback={<div className="h-64 bg-ivory-surface" aria-hidden="true" />}>
            <ShopTheLookSection designs={sortedDesigns} settings={settings} />
          </Suspense>
        ) : null}

        {/* Band 5: Simple 2-Option Fabric Guide & Testimonials + Custom Order */}
        <Suspense fallback={<div className="h-48 bg-ivory" aria-hidden="true" />}>
          <HowItWorksSection />
          {testimonials.length > 0 ? (
            <TestimonialsSection testimonials={testimonials} />
          ) : null}
        </Suspense>

        <div id="custom-order">
          <Suspense fallback={<div className="h-36 bg-ivory" aria-hidden="true" />}>
            <CustomDesignBanner settings={settings} />
          </Suspense>
        </div>
      </div>
    </PageTransition>
  );
}
