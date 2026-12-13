import { ArrowRight } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { CatalogueErrorState } from '@/components/catalogue/CatalogueStates';
import { PageTransition } from '@/components/common/PageTransition';
import {
  StructuredData,
  buildLocalBusinessSchema,
} from '@/components/common/StructuredData';
import { CategoryStrip } from '@/components/home/CategoryStrip';
import { CustomDesignBanner } from '@/components/home/CustomDesignBanner';
import { FinalEnquiryBanner } from '@/components/home/FinalEnquiryBanner';
import { HeroSection } from '@/components/home/HeroSection';
import { HowItWorksSection } from '@/components/home/HowItWorksSection';
import { InstagramReelsSection } from '@/components/home/InstagramReelsSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { Button } from '@/components/ui/Button';
import { DesignCard } from '@/components/ui/DesignCard';
import {
  CategoryPillRowSkeleton,
  DesignGridSkeleton,
} from '@/components/ui/LoadingSkeleton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useSiteData } from '@/context/SiteDataContext';
import { setPageMeta } from '@/lib/seo';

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

  const sortedDesigns = [...designs].sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );

  const featuredList = sortedDesigns.filter((d) => d.isFeatured);
  const featuredDesigns = (featuredList.length > 0 ? featuredList : sortedDesigns).slice(
    0,
    3,
  );
  const newArrivals = sortedDesigns.filter((d) => d.isNewArrival).slice(0, 3);

  return (
    <PageTransition>
      <div>
        <StructuredData id="hema-local-business" data={localBusinessSchema} />
      {/* 1. Royal Maroon Hero */}
      <HeroSection settings={settings} />

      {/* 2. Category Showcase Strip */}
      {isLoading ? (
        <div className="border-b border-gold-hairline bg-ivory-surface py-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <CategoryPillRowSkeleton count={5} />
          </div>
        </div>
      ) : (
        <CategoryStrip categories={categories} />
      )}

      {/* 3. Featured Signature Designs (3-Column Desktop Grid) */}
      <section
        aria-label="Featured Signature Designs"
        className="bg-ivory py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Curated Bridal & Couture Picks"
            title="Featured Signature Designs"
            subtitle="Signature hand-embroidered Maggam, zardozi, and bridal blouse compositions. Order any design directly on WhatsApp with your unique Design ID."
          />

          <div className="mt-10">
            {isLoading ? (
              <DesignGridSkeleton count={3} />
            ) : error ? (
              <CatalogueErrorState
                message={error}
                onRetry={retry}
                settings={settings}
              />
            ) : featuredDesigns.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredDesigns.map((design) => (
                  <DesignCard key={design.id} design={design} settings={settings} />
                ))}
              </div>
            ) : (
              <p className="text-center text-sm text-ink-muted">
                Publish designs in Sanity Studio to showcase your featured collection here.
              </p>
            )}
          </div>

          <div className="mt-10 flex justify-center">
            <Button
              to="/designs"
              variant="outline"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              View All Signature Designs
            </Button>
          </div>
        </div>
      </section>

      {/* 4. New Arrivals Section */}
      {isLoading || newArrivals.length > 0 ? (
        <section
          aria-label="New Arrivals"
          className="border-t border-gold-hairline bg-white py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Fresh From the Embroidery Frame"
              title="New Arrivals"
              subtitle="Newly introduced Aari, scallop neckline, and festive sleeve motifs starting from ₹2,000+."
            />

            <div className="mt-10">
              {isLoading ? (
                <DesignGridSkeleton count={3} />
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {newArrivals.map((design) => (
                    <DesignCard
                      key={design.id}
                      design={design}
                      settings={settings}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="mt-10 flex justify-center">
              <Button
                to="/designs?filter=new"
                variant="maroon"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4 text-gold-light" aria-hidden="true" />}
              >
                Explore New Arrivals
              </Button>
            </div>
          </div>
        </section>
      ) : null}

      {/* 5. How It Works — Two Bespoke Options */}
      <HowItWorksSection />

      {/* 6. Custom Design Callout Banner */}
      <CustomDesignBanner settings={settings} />

      {/* 7. Customer Testimonials */}
      {testimonials.length > 0 ? (
        <TestimonialsSection testimonials={testimonials} />
      ) : null}

      {/* 8. Instagram & Promotional Reels Showcase */}
      {reels.length > 0 ? (
        <InstagramReelsSection reels={reels} settings={settings} />
      ) : null}

      {/* 9. Final WhatsApp Enquiry CTA */}
      <FinalEnquiryBanner settings={settings} />
      </div>
    </PageTransition>
  );
}
