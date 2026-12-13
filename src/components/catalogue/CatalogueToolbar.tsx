import { RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { CategoryPill } from '@/components/ui/CategoryPill';
import type { Category } from '@/types';

export type CollectionHighlightFilter = 'all' | 'featured' | 'new';

interface CatalogueToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
  collectionFilter: CollectionHighlightFilter;
  onSelectCollectionFilter: (filter: CollectionHighlightFilter) => void;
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
    <div className="rounded-md border border-[#E8DDD0] bg-white p-4 shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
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
            placeholder="Search by Design Name or ID (e.g., HB-001 or 001)"
            className="w-full rounded-md border border-[#E8DDD0] bg-ivory py-2.5 pl-10 pr-10 text-sm text-ink placeholder:text-ink-muted/75 transition-colors focus:border-[#C9A24B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#C9A24B]"
          />
          {searchQuery.trim().length > 0 ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-ivory-surface hover:text-maroon"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {/* Highlight Toggles + Reset */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            aria-pressed={isFeatured}
            onClick={() => onSelectCollectionFilter(isFeatured ? 'all' : 'featured')}
            className={[
              'relative inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-200',
              isFeatured
                ? 'border-[#C9A24B] text-gold-light shadow-[0_6px_18px_-4px_rgba(74,14,23,0.22)]'
                : 'border-[#E8DDD0] bg-ivory text-ink hover:border-[#C9A24B]/65 hover:bg-ivory-surface',
            ].join(' ')}
          >
            {isFeatured ? (
              <motion.span
                layoutId="catalogue-highlight-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-maroon"
              />
            ) : null}
            <Sparkles className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
            <span className="relative z-10">Featured</span>
          </button>

          <button
            type="button"
            aria-pressed={isNew}
            onClick={() => onSelectCollectionFilter(isNew ? 'all' : 'new')}
            className={[
              'relative inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-200',
              isNew
                ? 'border-[#C9A24B] text-gold-light shadow-[0_6px_18px_-4px_rgba(74,14,23,0.22)]'
                : 'border-[#C9A24B]/35 bg-[#FDF0E6] text-ink shadow-[0_2px_10px_-4px_rgba(74,14,23,0.08)] hover:border-[#C9A24B]/65 hover:bg-[#F9E2D2]',
            ].join(' ')}
          >
            {isNew ? (
              <motion.span
                layoutId="catalogue-highlight-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-maroon"
              />
            ) : null}
            <span className="relative z-10">New Arrivals</span>
          </button>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-medium uppercase tracking-[0.1em] text-maroon transition-colors hover:bg-ivory-surface"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Category Pills Row */}
      <div className="mt-4 border-t border-[#E8DDD0] pt-4">
        <div
          role="group"
          aria-label="Filter by embroidery category"
          className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-0.5 sm:flex-wrap"
        >
          <CategoryPill
            label="All Designs"
            tone="peach"
            layoutId="catalogue-category-pill"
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
              layoutId="catalogue-category-pill"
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
