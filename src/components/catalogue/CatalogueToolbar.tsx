import { ArrowUpDown, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { CategoryPill } from '@/components/ui/CategoryPill';
import type { Category } from '@/types';

export type CollectionHighlightFilter = 'all' | 'featured' | 'new';
export type CatalogueSortOption = 'default' | 'price-asc' | 'price-desc' | 'time-asc';

interface CatalogueToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
  collectionFilter: CollectionHighlightFilter;
  onSelectCollectionFilter: (filter: CollectionHighlightFilter) => void;
  sortBy: CatalogueSortOption;
  onSortChange: (sort: CatalogueSortOption) => void;
  categoryCounts: Record<string, number>;
  totalDesignsCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

export function CatalogueToolbar({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onSelectCategory,
  collectionFilter,
  onSelectCollectionFilter,
  sortBy,
  onSortChange,
  categoryCounts,
  totalDesignsCount,
  hasActiveFilters,
  onResetFilters,
}: CatalogueToolbarProps) {
  const activeCategories = [...categories]
    .filter((cat) => cat.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const isFeatured = collectionFilter === 'featured';
  const isNew = collectionFilter === 'new';

  return (
    <div className="sticky top-20 z-20 rounded-md border border-gold-hairline bg-white/95 p-4 shadow-luxury backdrop-blur-md sm:p-5 lg:top-28">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 lg:max-w-md">
          <label htmlFor="catalogue-search" className="sr-only">
            Search designs by name or Design ID
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="catalogue-search"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by Design Name or ID (e.g., HB-001)"
            className="min-h-[44px] w-full rounded-md border border-gold-hairline bg-ivory py-2.5 pl-10 pr-10 text-sm text-ink placeholder:text-ink-muted/75 transition-colors focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
          />
          {searchQuery.trim().length > 0 ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-ivory-surface hover:text-maroon"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {/* Highlight Toggles, Sort & Reset */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            aria-pressed={isFeatured}
            onClick={() => onSelectCollectionFilter(isFeatured ? 'all' : 'featured')}
            className={[
              'inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-200',
              isFeatured
                ? 'border-gold bg-maroon text-gold-light shadow-luxury'
                : 'border-gold-hairline bg-ivory text-ink hover:border-gold hover:bg-ivory-surface',
            ].join(' ')}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Signature</span>
          </button>

          <button
            type="button"
            aria-pressed={isNew}
            onClick={() => onSelectCollectionFilter(isNew ? 'all' : 'new')}
            className={[
              'inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-200',
              isNew
                ? 'border-gold bg-maroon text-gold-light shadow-luxury'
                : 'border-gold/40 bg-ivory-surface text-ink hover:border-gold',
            ].join(' ')}
          >
            <span>New Arrivals</span>
          </button>

          {/* Simple Sort */}
          <div className="relative">
            <label htmlFor="catalogue-sort" className="sr-only">
              Sort designs
            </label>
            <ArrowUpDown
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <select
              id="catalogue-sort"
              value={sortBy}
              onChange={(event) => onSortChange(event.target.value as CatalogueSortOption)}
              className="min-h-[44px] appearance-none rounded-md border border-gold-hairline bg-ivory py-2 pl-8 pr-7 text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-colors focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
            >
              <option value="default">Sort: Curated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="time-asc">Fastest Crafting</option>
            </select>
          </div>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium uppercase tracking-[0.1em] text-maroon transition-colors hover:bg-ivory-surface"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Category Pills Row */}
      <div className="mt-4 border-t border-gold-hairline pt-4">
        <div
          role="group"
          aria-label="Filter by embroidery category"
          className="no-scrollbar flex items-center gap-2.5 overflow-x-auto py-0.5 sm:flex-wrap"
        >
          <CategoryPill
            label="All Designs"
            tone="peach"
            count={totalDesignsCount}
            active={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className="shrink-0"
          />

          {activeCategories.map((category) => (
            <CategoryPill
              key={category.id}
              label={category.name}
              tone={category.slug === 'bridal-collection' ? 'peach' : 'default'}
              count={categoryCounts[category.slug] ?? 0}
              active={selectedCategory === category.slug}
              onClick={() => onSelectCategory(category.slug)}
              className="shrink-0"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
