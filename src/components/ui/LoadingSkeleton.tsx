export function DesignCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col overflow-hidden rounded-sm border border-gold-hairline bg-white"
    >
      <div className="aspect-[4/3] w-full shimmer-luxury" />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="h-3 w-16 rounded shimmer-luxury" />
          <div className="h-3 w-24 rounded shimmer-luxury" />
        </div>
        <div className="mt-3 h-6 w-4/5 rounded shimmer-luxury" />
        <div className="mt-2 h-6 w-2/3 rounded shimmer-luxury" />
        <div className="mt-4 flex items-center justify-between">
          <div className="h-5 w-24 rounded shimmer-luxury" />
          <div className="h-4 w-20 rounded shimmer-luxury" />
        </div>
        <div className="mt-5 border-t border-gold-hairline/70 pt-4">
          <div className="h-9 w-full rounded-sm shimmer-luxury" />
        </div>
      </div>
    </div>
  );
}

export function DesignGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <DesignCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function CategoryPillRowSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="flex flex-wrap items-center justify-center gap-2.5">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="h-9 w-28 rounded-full shimmer-luxury" />
      ))}
    </div>
  );
}

export function DetailPageSkeleton() {
  return (
    <div aria-hidden="true" className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="aspect-[4/3] w-full rounded-sm border border-gold-hairline shimmer-luxury" />
      <div className="space-y-4 py-2">
        <div className="h-4 w-28 rounded shimmer-luxury" />
        <div className="h-10 w-3/4 rounded shimmer-luxury" />
        <div className="h-6 w-36 rounded shimmer-luxury" />
        <div className="space-y-2 pt-3">
          <div className="h-4 w-full rounded shimmer-luxury" />
          <div className="h-4 w-5/6 rounded shimmer-luxury" />
          <div className="h-4 w-2/3 rounded shimmer-luxury" />
        </div>
        <div className="pt-4">
          <div className="h-12 w-full rounded-sm shimmer-luxury" />
        </div>
      </div>
    </div>
  );
}
