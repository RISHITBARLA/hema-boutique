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
          className="absolute inset-0 rounded-full border-2 border-gold/25 border-r-[#C9A24B]/70 border-t-[#C9A24B]"
        />
        {/* Inner royal maroon seal with golden brand emblem */}
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/45 bg-maroon shadow-[0_4px_18px_-4px_rgba(74,14,23,0.35)]">
          <picture className="flex items-center justify-center">
            <source srcSet="/brand/hemaas-emblem-gold.webp" type="image/webp" />
            <img
              src="/brand/hemaas-emblem-gold.png"
              alt=""
              width={712}
              height={712}
              aria-hidden="true"
              className="h-11 w-11 object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
            />
          </picture>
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
