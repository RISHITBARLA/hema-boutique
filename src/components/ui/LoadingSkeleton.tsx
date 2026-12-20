import { BrandedLoader } from '@/components/common/RouteLoadingFallback';

export function DesignCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col overflow-hidden rounded-md border border-gold-hairline bg-white shadow-luxury"
    >
      <div className="aspect-[4/5] w-full shimmer-luxury" />
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="h-2.5 w-16 rounded shimmer-luxury" />
        <div className="mt-2 h-5 w-4/5 rounded shimmer-luxury" />
        <div className="mt-2 flex items-center justify-between">
          <div className="h-4 w-20 rounded shimmer-luxury" />
          <div className="h-3 w-14 rounded shimmer-luxury" />
        </div>
        <div className="mt-3 pt-2">
          <div className="h-9 w-full rounded-md shimmer-luxury" />
        </div>
      </div>
    </div>
  );
}

export function DesignGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="space-y-4">
      <BrandedLoader compact label="Loading designs..." />
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: count }).map((_, index) => (
          <DesignCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export function CategoryPillRowSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-2 overflow-hidden">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="h-9 w-24 shrink-0 rounded-full shimmer-luxury" />
      ))}
    </div>
  );
}

export function DetailPageSkeleton() {
  return (
    <div className="space-y-6">
      <BrandedLoader compact label="Loading design details..." />
      <div aria-hidden="true" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="aspect-[4/5] w-full rounded-md border border-gold-hairline shadow-luxury shimmer-luxury" />
        <div className="space-y-4 py-2">
          <div className="h-4 w-28 rounded shimmer-luxury" />
          <div className="h-9 w-3/4 rounded shimmer-luxury" />
          <div className="h-6 w-36 rounded shimmer-luxury" />
          <div className="h-12 w-full rounded-md shimmer-luxury" />
          <div className="space-y-2 pt-2">
            <div className="h-4 w-full rounded shimmer-luxury" />
            <div className="h-4 w-5/6 rounded shimmer-luxury" />
          </div>
        </div>
      </div>
    </div>
  );
}
