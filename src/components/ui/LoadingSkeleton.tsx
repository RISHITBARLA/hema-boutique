import { BrandedLoader } from '@/components/common/RouteLoadingFallback';

export function DesignCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col overflow-hidden rounded-md border border-[#E8DDD0] bg-white shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)]"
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
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E8DDD0] pt-4">
          <div className="h-10 w-36 rounded-md shimmer-luxury" />
          <div className="h-4 w-20 rounded shimmer-luxury" />
        </div>
      </div>
    </div>
  );
}

export function DesignGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-6">
      <BrandedLoader compact label="Curating signature pieces..." />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }).map((_, index) => (
          <DesignCardSkeleton key={index} />
        ))}
      </div>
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
    <div className="space-y-8">
      <BrandedLoader compact label="Loading design details..." />
      <div aria-hidden="true" className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="aspect-[4/3] w-full rounded-md border border-[#E8DDD0] shadow-[0_4px_24px_-6px_rgba(74,14,23,0.08)] shimmer-luxury" />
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
            <div className="h-11 w-48 rounded-md shimmer-luxury" />
          </div>
        </div>
      </div>
    </div>
  );
}
