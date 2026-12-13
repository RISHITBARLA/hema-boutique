import { motion } from 'motion/react';

interface BrandedLoaderProps {
  label?: string;
  compact?: boolean;
}

export function BrandedLoader({
  label = 'Loading HEMA BOUTIQUE...',
  compact = false,
}: BrandedLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        'flex flex-col items-center justify-center bg-ivory px-4 text-center',
        compact ? 'py-10' : 'min-h-[55vh] py-16',
      ].join(' ')}
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        {/* Animated antique gold outer ring */}
        <motion.span
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-[#C9A24B]/25 border-t-[#C9A24B] border-r-[#C9A24B]/70"
        />
        {/* Inner royal maroon seal with HB monogram */}
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A24B]/40 bg-maroon shadow-[0_4px_16px_-4px_rgba(74,14,23,0.3)]">
          <span className="font-serif text-base font-bold tracking-[0.08em] text-[#E6C981]">
            HB
          </span>
        </div>
      </div>

      <p className="mt-4 font-serif text-lg font-medium tracking-[0.06em] text-ink-muted">
        {label}
      </p>
    </div>
  );
}

export function RouteLoadingFallback() {
  return <BrandedLoader />;
}
