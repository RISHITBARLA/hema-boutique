import { ArrowRight } from 'lucide-react';
import { CategoryStrip } from '@/components/home/CategoryStrip';
import { CustomDesignBanner } from '@/components/home/CustomDesignBanner';
import { FinalEnquiryBanner } from '@/components/home/FinalEnquiryBanner';
import { HeroSection } from '@/components/home/HeroSection';
import { HowItWorksSection } from '@/components/home/HowItWorksSection';
import { InstagramReelsSection } from '@/components/home/InstagramReelsSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { Button } from '@/components/ui/Button';
import { DesignCard } from '@/components/ui/DesignCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  PLACEHOLDER_CATEGORIES,
  PLACEHOLDER_DESIGNS,
  PLACEHOLDER_REELS,
  PLACEHOLDER_SITE_SETTINGS,
  PLACEHOLDER_TESTIMONIALS,
} from '@/data/mockData';

export function HomePage() {
  const settings = PLACEHOLDER_SITE_SETTINGS;
  const featuredDesigns = PLACEHOLDER_DESIGNS.filter((d) => d.isFeatured)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, 3);
  const newArrivals = PLACEHOLDER_DESIGNS.filter((d) => d.isNewArrival)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .slice(0, 3);

  return (
    <div>
      {/* 1. Royal Maroon Hero */}
      <HeroSection settings={settings} />

      {/* 2. Category Showcase Strip */}
      <CategoryStrip categories={PLACEHOLDER_CATEGORIES} />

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

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDesigns.map((design) => (
              <DesignCard key={design.id} design={design} settings={settings} />
            ))}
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

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {newArrivals.map((design) => (
              <DesignCard key={design.id} design={design} settings={settings} />
            ))}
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

      {/* 5. How It Works — Two Bespoke Options */}
      <HowItWorksSection />

      {/* 6. Custom Design Callout Banner */}
      <CustomDesignBanner settings={settings} />

      {/* 7. Customer Testimonials (Clearly Marked Placeholders) */}
      <TestimonialsSection testimonials={PLACEHOLDER_TESTIMONIALS} />

      {/* 8. Instagram & Promotional Reels Showcase */}
      <InstagramReelsSection reels={PLACEHOLDER_REELS} settings={settings} />

      {/* 9. Final WhatsApp Enquiry CTA */}
      <FinalEnquiryBanner settings={settings} />
    </div>
  );
}
