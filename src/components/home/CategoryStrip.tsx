import { CategoryPill } from '@/components/ui/CategoryPill';
import type { Category } from '@/types';

interface CategoryStripProps {
  categories: Category[];
}

export function CategoryStrip({ categories }: CategoryStripProps) {
  const activeCategories = categories
    .filter((cat) => cat.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section
      aria-label="Browse by Embroidery Category"
      className="border-b border-gold-hairline bg-ivory-surface"
    >
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 lg:py-5">
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-0.5 lg:flex-wrap lg:justify-center">
          <CategoryPill
            label="All Signature Designs"
            to="/designs"
            tone="peach"
            layoutId="home-strip-active"
            active
            className="shrink-0"
          />

          {activeCategories.map((category) => (
            <CategoryPill
              key={category.id}
              label={category.name}
              tone={category.slug === 'bridal-collection' ? 'peach' : 'default'}
              to={`/designs?category=${category.slug}`}
              className="shrink-0"
            />
          ))}

          <CategoryPill
            label="New Arrivals"
            to="/designs?filter=new"
            tone="peach"
            className="shrink-0"
          />
        </div>
      </div>
    </section>
  );
}
