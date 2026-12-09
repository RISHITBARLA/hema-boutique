import { ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CatalogueEmptyState,
  CatalogueErrorState,
} from '@/components/catalogue/CatalogueStates';
import {
  CatalogueToolbar,
  type CollectionHighlightFilter,
} from '@/components/catalogue/CatalogueToolbar';
import { CustomDesignBanner } from '@/components/home/CustomDesignBanner';
import { Button } from '@/components/ui/Button';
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
import type { Category, Design } from '@/types';

const PAGE_SIZE = 6;

interface CatalogueDataState {
  designs: Design[];
  categories: Category[];
  isLoading: boolean;
  error: string | null;
}

export function DesignsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const settings = PLACEHOLDER_SITE_SETTINGS;

  // Ready for Phase 6 async Sanity CMS fetching without changing UI structure
  const [catalogueState, setCatalogueState] = useState<CatalogueDataState>(() => ({
    designs: [...PLACEHOLDER_DESIGNS].sort((a, b) => a.displayOrder - b.displayOrder),
    categories: [...PLACEHOLDER_CATEGORIES].sort((a, b) => a.displayOrder - b.displayOrder),
    isLoading: false,
    error: null,
  }));

  const selectedCategory = searchParams.get('category') || 'all';
  const rawFilter = searchParams.get('filter');
  const collectionFilter: CollectionHighlightFilter =
    rawFilter === 'featured' || rawFilter === 'new' ? rawFilter : 'all';
  const searchQuery = searchParams.get('q') || '';

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Reset pagination when URL filters change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedCategory, collectionFilter, searchQuery]);

  const reloadCatalogue = useCallback(() => {
    setCatalogueState({
      designs: [...PLACEHOLDER_DESIGNS].sort((a, b) => a.displayOrder - b.displayOrder),
      categories: [...PLACEHOLDER_CATEGORIES].sort((a, b) => a.displayOrder - b.displayOrder),
      isLoading: false,
      error: null,
    });
  }, []);

  const updateUrlParams = useCallback(
    (
      updates: {
        category?: string;
        filter?: CollectionHighlightFilter;
        q?: string;
      },
      options?: { replace?: boolean },
    ) => {
      const next = new URLSearchParams(searchParams);

      if (updates.category !== undefined) {
        if (updates.category === 'all' || updates.category === '') {
          next.delete('category');
        } else {
          next.set('category', updates.category);
        }
      }

      if (updates.filter !== undefined) {
        if (updates.filter === 'all') {
          next.delete('filter');
        } else {
          next.set('filter', updates.filter);
        }
      }

      if (updates.q !== undefined) {
        if (updates.q.trim() === '') {
          next.delete('q');
        } else {
          next.set('q', updates.q);
        }
      }

      setSearchParams(next, options);
    },
    [searchParams, setSearchParams],
  );

  const handleResetFilters = useCallback(() => {
    setSearchParams({});
  }, [setSearchParams]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const design of catalogueState.designs) {
      const slug = design.category.slug;
      counts[slug] = (counts[slug] ?? 0) + 1;
    }
    return counts;
  }, [catalogueState.designs]);

  const selectedCategoryObj = useMemo(
    () => catalogueState.categories.find((cat) => cat.slug === selectedCategory),
    [catalogueState.categories, selectedCategory],
  );

  const filteredDesigns = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const compactQuery = normalizedQuery.replace(/[^a-z0-9]/g, '');

    return catalogueState.designs.filter((design) => {
      if (selectedCategory !== 'all' && design.category.slug !== selectedCategory) {
        return false;
      }

      if (collectionFilter === 'featured' && !design.isFeatured) {
        return false;
      }

      if (collectionFilter === 'new' && !design.isNewArrival) {
        return false;
      }

      if (normalizedQuery) {
        const titleMatch = design.title.toLowerCase().includes(normalizedQuery);
        const idLower = design.designId.toLowerCase();
        const compactId = idLower.replace(/[^a-z0-9]/g, '');
        const idMatch =
          idLower.includes(normalizedQuery) ||
          (compactQuery.length > 0 && compactId.includes(compactQuery));

        if (!titleMatch && !idMatch) {
          return false;
        }
      }

      return true;
    });
  }, [catalogueState.designs, selectedCategory, collectionFilter, searchQuery]);

  const visibleDesigns = useMemo(
    () => filteredDesigns.slice(0, visibleCount),
    [filteredDesigns, visibleCount],
  );

  const remainingCount = Math.max(0, filteredDesigns.length - visibleDesigns.length);
  const hasActiveFilters =
    selectedCategory !== 'all' ||
    collectionFilter !== 'all' ||
    searchQuery.trim().length > 0;

  const activeSectionLabel =
    selectedCategoryObj?.name ??
    (collectionFilter === 'featured'
      ? 'Featured Designs'
      : collectionFilter === 'new'
        ? 'New Arrivals'
        : null);

  return (
    <div>
      {/* Page Header & Breadcrumb */}
      <section
        aria-label="Signature Designs Header"
        className="border-b border-gold-hairline bg-ivory-surface py-10 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                {activeSectionLabel ? (
                  <Link to="/designs" className="transition-colors hover:text-maroon">
                    Signature Collection
                  </Link>
                ) : (
                  <span aria-current="page" className="text-maroon">
                    Signature Collection
                  </span>
                )}
              </li>
              {activeSectionLabel ? (
                <>
                  <li aria-hidden="true">
                    <ChevronRight className="h-3.5 w-3.5 text-gold" />
                  </li>
                  <li>
                    <span aria-current="page" className="text-maroon">
                      {activeSectionLabel}
                    </span>
                  </li>
                </>
              ) : null}
            </ol>
          </nav>

          <SectionHeading
            eyebrow="Curated Maggam & Aari Archive"
            title={
              selectedCategoryObj
                ? selectedCategoryObj.name
                : collectionFilter === 'new'
                  ? 'New Arrivals Collection'
                  : collectionFilter === 'featured'
                    ? 'Featured Signature Designs'
                    : 'Signature Designs Collection'
            }
            subtitle={
              selectedCategoryObj?.description ??
              'Browse our handcrafted Maggam work, Aari embroidery, and bridal blouse designs. Search by design name or Design ID and order directly on WhatsApp.'
            }
          />

          <div className="mt-6 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-hairline bg-white px-4 py-1.5 text-xs font-medium tracking-[0.08em] text-ink">
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
              <span>
                {catalogueState.isLoading
                  ? 'Loading collection...'
                  : `${filteredDesigns.length} ${
                      filteredDesigns.length === 1 ? 'Design' : 'Designs'
                    } ${hasActiveFilters ? 'Matching Filters' : 'Available'}`}
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Catalogue Workspace */}
      <section aria-label="Catalogue Filter and Grid" className="bg-ivory py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {catalogueState.isLoading ? (
            <div className="space-y-8">
              <div className="rounded-sm border border-gold-hairline bg-white p-6">
                <CategoryPillRowSkeleton count={5} />
              </div>
              <DesignGridSkeleton count={6} />
            </div>
          ) : catalogueState.error ? (
            <CatalogueErrorState
              message={catalogueState.error}
              onRetry={reloadCatalogue}
              settings={settings}
            />
          ) : (
            <div className="space-y-8">
              <CatalogueToolbar
                searchQuery={searchQuery}
                onSearchChange={(q) => updateUrlParams({ q }, { replace: true })}
                categories={catalogueState.categories}
                selectedCategory={selectedCategory}
                onSelectCategory={(category) => updateUrlParams({ category })}
                collectionFilter={collectionFilter}
                onSelectCollectionFilter={(filter) => updateUrlParams({ filter })}
                categoryCounts={categoryCounts}
                totalDesignsCount={catalogueState.designs.length}
                hasActiveFilters={hasActiveFilters}
                onResetFilters={handleResetFilters}
              />

              {filteredDesigns.length === 0 ? (
                <CatalogueEmptyState
                  searchQuery={searchQuery}
                  selectedCategoryName={selectedCategoryObj?.name}
                  onReset={handleResetFilters}
                  settings={settings}
                />
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                    <p>
                      Showing{' '}
                      <span className="font-semibold text-ink">
                        {visibleDesigns.length}
                      </span>{' '}
                      of{' '}
                      <span className="font-semibold text-ink">
                        {filteredDesigns.length}
                      </span>{' '}
                      designs
                    </p>
                    <p className="uppercase tracking-[0.12em]">
                      Placeholder Assets • Real Photos Pending
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleDesigns.map((design) => (
                      <DesignCard
                        key={design.id}
                        design={design}
                        settings={settings}
                      />
                    ))}
                  </div>

                  {remainingCount > 0 ? (
                    <div className="flex flex-col items-center gap-3 pt-4">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                      >
                        Load More Designs ({remainingCount} remaining)
                      </Button>
                    </div>
                  ) : null}
                </>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Custom Design Banner */}
      <div className="bg-ivory pt-2">
        <CustomDesignBanner settings={settings} />
      </div>
    </div>
  );
}
