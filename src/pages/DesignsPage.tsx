import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CatalogueEmptyState,
  CatalogueErrorState,
} from '@/components/catalogue/CatalogueStates';
import {
  CatalogueToolbar,
  type CatalogueSortOption,
  type CollectionHighlightFilter,
} from '@/components/catalogue/CatalogueToolbar';
import { PageTransition } from '@/components/common/PageTransition';
import { CustomDesignBanner } from '@/components/home/CustomDesignBanner';
import { Button } from '@/components/ui/Button';
import { DesignCard } from '@/components/ui/DesignCard';
import {
  CategoryPillRowSkeleton,
  DesignGridSkeleton,
} from '@/components/ui/LoadingSkeleton';
import { useSiteData } from '@/context/SiteDataContext';
import { resetPageMeta, setPageMeta } from '@/lib/seo';

const PAGE_SIZE = 8;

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

  const headingTitle = selectedCategoryObj
    ? selectedCategoryObj.name
    : collectionFilter === 'new'
      ? 'New Arrivals'
      : collectionFilter === 'featured'
        ? 'Signature Designs'
        : 'All Embroidery Designs';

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
  }, [selectedCategoryObj, collectionFilter]);

  return (
    <PageTransition>
      <div className="bg-ivory">
        {/* Direct, Zero-Banner Catalogue Workspace — Photos Visible Immediately Above the Fold! */}
        <section
          aria-label="Catalogue Filter and Grid"
          className="pb-10 pt-2 sm:pb-14 sm:pt-5"
        >
          <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
            {isLoading ? (
              <div className="space-y-5 pt-2">
                <CategoryPillRowSkeleton count={6} />
                <DesignGridSkeleton count={8} />
              </div>
            ) : error ? (
              <CatalogueErrorState
                message={error}
                onRetry={retry}
                settings={settings}
              />
            ) : (
              <div className="space-y-4 sm:space-y-5">
                <CatalogueToolbar
                  title={headingTitle}
                  filteredCount={filteredDesigns.length}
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
                    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                      {visibleDesigns.map((design) => (
                        <DesignCard
                          key={design.id}
                          design={design}
                          settings={settings}
                        />
                      ))}
                    </div>

                    {remainingCount > 0 ? (
                      <div className="mt-8 flex flex-col items-center gap-2">
                        <Button
                          variant="outline"
                          size="md"
                          onClick={() =>
                            setVisibleCount((prev) => prev + PAGE_SIZE)
                          }
                        >
                          Show More Designs ({remainingCount} left)
                        </Button>
                      </div>
                    ) : null}
                  </>
                )}
              </div>
            )}
          </div>
        </section>

        <CustomDesignBanner settings={settings} />
      </div>
    </PageTransition>
  );
}
