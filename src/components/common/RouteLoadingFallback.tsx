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
      <div className="relative flex h-20 w-20 items-center justify-center">
        {/* Animated antique gold outer ring */}
        <motion.span
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-gold/25 border-r-gold/70 border-t-gold"
        />
        {/* Exact Hemaa's Boutique Emblem */}
        <picture className="inline-flex items-center justify-center">
          <source srcSet="/images/hemaas-emblem.webp" type="image/webp" />
          <img
            src="/images/hemaas-emblem.png"
            alt="HEMA BOUTIQUE"
            width={452}
            height={298}
            className="h-11 w-auto select-none object-contain"
          />
        </picture>
      </div>

      <p className="mt-3.5 font-serif text-lg font-medium tracking-[0.06em] text-ink-muted">
        {label}
      </p>
    </div>
  );
}

export function RouteLoadingFallback() {
  return <BrandedLoader />;
}
