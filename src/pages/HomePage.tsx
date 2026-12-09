import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { CategoryPill } from '@/components/ui/CategoryPill';
import { DesignCard } from '@/components/ui/DesignCard';
import {
  CategoryPillRowSkeleton,
  DesignGridSkeleton,
} from '@/components/ui/LoadingSkeleton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  PLACEHOLDER_CATEGORIES,
  PLACEHOLDER_DESIGNS,
  PLACEHOLDER_SITE_SETTINGS,
} from '@/data/mockData';
import { getCustomDesignWhatsAppHref, trackWhatsAppClick } from '@/lib/whatsapp';

/**
 * Phase 1 Preview Shell:
 * Exercises the Royal Indian Luxury design tokens, typography, and Phase 1
 * reusable components. Will be replaced by the full Concept 1 Homepage in Phase 2.
 */
export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [showSkeletonPreview, setShowSkeletonPreview] = useState(false);

  const visibleDesigns =
    activeCategory === 'all'
      ? PLACEHOLDER_DESIGNS
      : PLACEHOLDER_DESIGNS.filter((d) => d.category.slug === activeCategory);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-sm border border-gold-hairline bg-white p-6 shadow-luxury sm:p-10">
          <SectionHeading
            eyebrow="Phase 1 Foundation"
            title="Royal Indian Luxury Design System"
            subtitle="Core typography, color tokens, two-tier luxury header, footer shell, WhatsApp ordering utilities, and reusable UI components are now scaffolded and ready for Phase 2."
          />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button to="/designs" variant="gold">
              Explore Catalogue Route
            </Button>
            <Button to="/about" variant="maroon">
              About Route Shell
            </Button>
            <Button
              href={getCustomDesignWhatsAppHref(PLACEHOLDER_SITE_SETTINGS)}
              target="_blank"
              rel="noopener noreferrer"
              variant="emerald"
              leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
              onClick={() => trackWhatsAppClick({ clickType: 'custom_enquiry' })}
            >
              WhatsApp Enquiry CTA
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowSkeletonPreview((prev) => !prev)}
            >
              {showSkeletonPreview ? 'Show Sample Cards' : 'Preview Skeletons'}
            </Button>
          </div>
        </div>

        <section className="mt-14" aria-label="Phase 1 component preview">
          <div className="flex flex-col items-center justify-between gap-4 border-b border-gold-hairline pb-6 sm:flex-row">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                Component Verification
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
                Category Pills &amp; 4:3 Design Cards (Placeholder Assets)
              </h3>
            </div>

            {showSkeletonPreview ? (
              <CategoryPillRowSkeleton count={4} />
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-2">
                <CategoryPill
                  label="All Designs"
                  count={PLACEHOLDER_DESIGNS.length}
                  active={activeCategory === 'all'}
                  onClick={() => setActiveCategory('all')}
                />
                {PLACEHOLDER_CATEGORIES.map((category) => (
                  <CategoryPill
                    key={category.id}
                    label={category.name}
                    active={activeCategory === category.slug}
                    onClick={() => setActiveCategory(category.slug)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="mt-8">
            {showSkeletonPreview ? (
              <DesignGridSkeleton count={4} />
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {visibleDesigns.map((design) => (
                  <DesignCard
                    key={design.id}
                    design={design}
                    settings={PLACEHOLDER_SITE_SETTINGS}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
