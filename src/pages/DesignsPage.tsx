import { ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CatalogueEmptyState,
  CatalogueErrorState,
} from '@/components/catalogue/CatalogueStates';
import {
  CatalogueToolbar,
  type CatalogueSortOption,
  type CollectionHighlightFilter,
} from '@/components/catalogue/CatalogueToolbar';
import { CustomDesignBanner } from '@/components/home/CustomDesignBanner';
import { PageTransition } from '@/components/common/PageTransition';
import { Button } from '@/components/ui/Button';
import { DesignCard } from '@/components/ui/DesignCard';
import {
  CategoryPillRowSkeleton,
  DesignGridSkeleton,
} from '@/components/ui/LoadingSkeleton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useSiteData } from '@/context/SiteDataContext';
import { resetPageMeta, setPageMeta } from '@/lib/seo';

const PAGE_SIZE = 6;

function parseCraftingDays(craftingTime: string): number {
  const match = craftingTime.match(/\d+/);
  return match ? Number(match[0]) : Number.MAX_SAFE_INTEGER;
}

function getNumericPrice(priceAmount?: number, priceType?: string): number {
  if (typeof priceAmount === 'number' && priceAmount > 0) return priceAmount;
  return priceType === 'enquiry' ? Number.MAX_SAFE_INTEGER : 0;
}

export function DesignsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { settings, categories, designs, isLoading, error, retry } = useSiteData();

  const sortedDesigns = useMemo(
    () => [...designs].sort((a, b) => a.displayOrder - b.displayOrder),
    [designs],
  );

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.displayOrder - b.displayOrder),
    [categories],
  );

  const selectedCategory = searchParams.get('category') || 'all';
  const rawFilter = searchParams.get('filter');
  const collectionFilter: CollectionHighlightFilter =
    rawFilter === 'featured' || rawFilter === 'new' ? rawFilter : 'all';
  const rawSort = searchParams.get('sort');
  const sortBy: CatalogueSortOption =
    rawSort === 'price-asc' || rawSort === 'price-desc' || rawSort === 'time-asc'
      ? rawSort
      : 'default';
  const searchQuery = searchParams.get('q') || '';

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Reset pagination when URL filters change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedCategory, collectionFilter, searchQuery, sortBy]);

  const updateUrlParams = useCallback(
    (
      updates: {
        category?: string;
        filter?: CollectionHighlightFilter;
        sort?: CatalogueSortOption;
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

      if (updates.sort !== undefined) {
        if (updates.sort === 'default') {
          next.delete('sort');
        } else {
          next.set('sort', updates.sort);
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
    for (const design of sortedDesigns) {
      const slug = design.category.slug;
      counts[slug] = (counts[slug] ?? 0) + 1;
    }
    return counts;
  }, [sortedDesigns]);

  const selectedCategoryObj = useMemo(
    () => sortedCategories.find((cat) => cat.slug === selectedCategory),
    [sortedCategories, selectedCategory],
  );

  const filteredDesigns = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const compactQuery = normalizedQuery.replace(/[^a-z0-9]/g, '');

    const matched = sortedDesigns.filter((design) => {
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

    if (sortBy === 'price-asc') {
      return [...matched].sort(
        (a, b) =>
          getNumericPrice(a.priceAmount, a.priceType) -
          getNumericPrice(b.priceAmount, b.priceType),
      );
    }
    if (sortBy === 'price-desc') {
      return [...matched].sort((a, b) => {
        const pa = a.priceAmount ?? -1;
        const pb = b.priceAmount ?? -1;
        return pb - pa;
      });
    }
    if (sortBy === 'time-asc') {
      return [...matched].sort(
        (a, b) => parseCraftingDays(a.craftingTime) - parseCraftingDays(b.craftingTime),
      );
    }

    return matched;
  }, [sortedDesigns, selectedCategory, collectionFilter, searchQuery, sortBy]);

  const visibleDesigns = useMemo(
    () => filteredDesigns.slice(0, visibleCount),
    [filteredDesigns, visibleCount],
  );

  const remainingCount = Math.max(0, filteredDesigns.length - visibleDesigns.length);
  const hasActiveFilters =
    selectedCategory !== 'all' ||
    collectionFilter !== 'all' ||
    sortBy !== 'default' ||
    searchQuery.trim().length > 0;

  const activeSectionLabel =
    selectedCategoryObj?.name ??
    (collectionFilter === 'featured'
      ? 'Featured Designs'
      : collectionFilter === 'new'
        ? 'New Arrivals'
        : null);

  useEffect(() => {
    const title = selectedCategoryObj
      ? `${selectedCategoryObj.name} — Maggam & Bridal Designs`
      : collectionFilter === 'new'
        ? 'New Arrivals — Fresh Maggam & Aari Designs'
        : collectionFilter === 'featured'
          ? 'Featured Signature Designs'
          : 'Signature Designs Collection — Maggam & Aari Catalogue';

    const description =
      selectedCategoryObj?.description ||
      'Browse handcrafted Maggam work, Aari embroidery, and bridal blouse designs from HEMA BOUTIQUE. Search by Design ID and order directly on WhatsApp.';

    setPageMeta({
      title,
      description,
      canonicalPath: '/designs',
      image: selectedCategoryObj?.coverImage?.url,
      imageAlt: selectedCategoryObj?.coverImage?.alt || title,
    });
    return () => resetPageMeta();
  }, [
    selectedCategoryObj,
    collectionFilter,
  ]);

  return (
    <PageTransition>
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
            as="h1"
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
                {isLoading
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
          {isLoading ? (
            <div className="space-y-8">
              <div className="rounded-sm border border-gold-hairline bg-white p-6">
                <CategoryPillRowSkeleton count={5} />
              </div>
              <DesignGridSkeleton count={6} />
            </div>
          ) : error ? (
            <CatalogueErrorState
              message={error}
              onRetry={retry}
              settings={settings}
            />
          ) : (
            <div className="space-y-8">
              <CatalogueToolbar
                searchQuery={searchQuery}
                onSearchChange={(q) => updateUrlParams({ q }, { replace: true })}
                categories={sortedCategories}
                selectedCategory={selectedCategory}
                onSelectCategory={(category) => updateUrlParams({ category })}
                collectionFilter={collectionFilter}
                onSelectCollectionFilter={(filter) => updateUrlParams({ filter })}
                sortBy={sortBy}
                onSortChange={(sort) => updateUrlParams({ sort })}
                categoryCounts={categoryCounts}
                totalDesignsCount={sortedDesigns.length}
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
                    {settings.isPlaceholder ? (
                      <p className="uppercase tracking-[0.12em]">
                        Placeholder Assets • Real Photos Pending
                      </p>
                    ) : null}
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
    </PageTransition>
  );
}
