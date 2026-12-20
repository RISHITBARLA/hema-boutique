import { ArrowUpDown, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { CategoryPill } from '@/components/ui/CategoryPill';
import type { Category } from '@/types';

export type CollectionHighlightFilter = 'all' | 'featured' | 'new';
export type CatalogueSortOption = 'default' | 'price-asc' | 'price-desc' | 'time-asc';

interface CatalogueToolbarProps {
  title: string;
  filteredCount: number;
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
  title,
  filteredCount,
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
    <div className="sticky top-14 z-20 -mx-3.5 border-b border-gold-hairline bg-ivory/95 px-3.5 py-3 backdrop-blur-md sm:top-16 sm:mx-0 sm:rounded-md sm:border sm:bg-white/95 sm:px-4 sm:py-3.5 sm:shadow-sm">
      {/* Row 1: Compact Title + Count on Left, Search + Sort on Right */}
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-baseline justify-between gap-2 lg:justify-start">
          <h1 className="font-serif text-xl font-semibold leading-tight text-ink sm:text-2xl">
            {title}
          </h1>
          <span className="rounded-full border border-gold-hairline bg-ivory-surface px-2.5 py-0.5 text-[11px] font-semibold text-maroon">
            {filteredCount} {filteredCount === 1 ? 'Design' : 'Designs'}
          </span>
        </div>

        <div className="flex items-center gap-2 lg:w-auto lg:min-w-[420px]">
          {/* Search Input */}
          <div className="relative flex-1">
            <label htmlFor="catalogue-search" className="sr-only">
              Search designs by name or Design ID
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="catalogue-search"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search name or ID (HB-001)..."
              className="h-9 w-full rounded-md border border-gold-hairline bg-white pl-8 pr-8 text-xs text-ink placeholder:text-ink-muted/75 transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold sm:h-10 sm:bg-ivory sm:text-sm sm:focus:bg-white"
            />
            {searchQuery.trim().length > 0 ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-1.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:bg-ivory-surface hover:text-maroon"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* Sort Select */}
          <div className="relative shrink-0">
            <label htmlFor="catalogue-sort" className="sr-only">
              Sort designs
            </label>
            <ArrowUpDown
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <select
              id="catalogue-sort"
              value={sortBy}
              onChange={(event) => onSortChange(event.target.value as CatalogueSortOption)}
              className="h-9 appearance-none rounded-md border border-gold-hairline bg-white pl-7 pr-6 text-[11px] font-semibold uppercase tracking-[0.06em] text-ink transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold sm:h-10 sm:bg-ivory sm:text-xs"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="time-asc">Fastest Delivery</option>
            </select>
          </div>
        </div>
      </div>

      {/* Row 2: Single Scrollable Strip of Category & Highlight Chips */}
      <div
        role="group"
        aria-label="Filter designs"
        className="no-scrollbar mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5"
      >
        <CategoryPill
          label="All"
          tone="peach"
          count={totalDesignsCount}
          active={selectedCategory === 'all' && collectionFilter === 'all'}
          onClick={() => {
            onSelectCategory('all');
            onSelectCollectionFilter('all');
          }}
          className="shrink-0"
        />

        <button
          type="button"
          aria-pressed={isFeatured}
          onClick={() => onSelectCollectionFilter(isFeatured ? 'all' : 'featured')}
          className={[
            'inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors sm:min-h-[38px]',
            isFeatured
              ? 'border-maroon bg-maroon text-gold-light'
              : 'border-gold-hairline bg-white text-ink hover:border-gold hover:bg-ivory-surface',
          ].join(' ')}
        >
          <Sparkles className="h-3 w-3 text-gold" aria-hidden="true" />
          <span>Signature</span>
        </button>

        <button
          type="button"
          aria-pressed={isNew}
          onClick={() => onSelectCollectionFilter(isNew ? 'all' : 'new')}
          className={[
            'inline-flex min-h-[36px] shrink-0 items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors sm:min-h-[38px]',
            isNew
              ? 'border-maroon bg-maroon text-gold-light'
              : 'border-gold-hairline bg-white text-ink hover:border-gold hover:bg-ivory-surface',
          ].join(' ')}
        >
          <span>New Arrivals</span>
        </button>

        {activeCategories.map((category) => (
          <CategoryPill
            key={category.id}
            label={category.name}
            count={categoryCounts[category.slug] ?? 0}
            active={selectedCategory === category.slug}
            onClick={() => onSelectCategory(category.slug)}
            className="shrink-0"
          />
        ))}

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full border border-maroon/25 bg-ivory-surface px-3 py-1 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-ivory sm:min-h-[38px]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
