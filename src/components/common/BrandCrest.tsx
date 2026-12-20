interface BrandCrestProps {
  brandName?: string;
  tone?: 'light' | 'dark';
  layout?: 'horizontal' | 'stacked';
  compact?: boolean;
  showSubtitle?: boolean;
  size?: string;
  variant?: 'logo' | 'emblem' | 'wordmark' | string;
  className?: string;
}

export function BrandCrest({
  brandName = 'HEMA BOUTIQUE',
  tone = 'light',
  layout = 'horizontal',
  compact = false,
  size,
  variant = 'logo',
  className = '',
}: BrandCrestProps) {
  const isDarkBg = tone === 'dark';
  const isStacked = layout === 'stacked' || size === 'card' || size === 'xl';
  const isSmall = size === 'sm' || size === 'compact' || compact;

  const emblemHeight = isSmall
    ? 'h-8 sm:h-9 w-auto'
    : isStacked
      ? 'h-12 sm:h-14 w-auto'
      : 'h-11 sm:h-12 w-auto';

  const wordmarkHeight = isSmall
    ? 'h-9 sm:h-10 w-auto'
    : isStacked
      ? 'h-12 sm:h-14 w-auto'
      : size === 'lg'
        ? 'h-12 sm:h-16 w-auto'
        : 'h-10 sm:h-12 w-auto';

  const emblemEl = (
    <picture className="inline-flex shrink-0 items-center">
      <source srcSet="/images/hemaas-emblem.webp" type="image/webp" />
      <img
        src="/images/hemaas-emblem.png"
        alt={variant === 'emblem' ? brandName : ''}
        width={452}
        height={298}
        decoding="async"
        className={['block select-none object-contain', emblemHeight].join(' ')}
      />
    </picture>
  );

  const wordmarkEl = (
    <picture className="inline-flex shrink-0 items-center">
      <source srcSet="/images/hemaas-wordmark.webp" type="image/webp" />
      <img
        src="/images/hemaas-wordmark.png"
        alt={brandName}
        width={600}
        height={180}
        decoding="async"
        className={['block select-none object-contain', wordmarkHeight].join(' ')}
      />
    </picture>
  );

  return (
    <span
      className={[
        'inline-flex shrink-0 items-center',
        isStacked ? 'flex-col justify-center gap-1' : 'flex-row gap-2',
        isDarkBg
          ? 'rounded-md border border-gold/40 bg-ivory/95 px-2.5 py-1 shadow-sm'
          : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {variant === 'emblem' ? (
        emblemEl
      ) : variant === 'wordmark' ? (
        wordmarkEl
      ) : (
        <>
          {emblemEl}
          {wordmarkEl}
        </>
      )}
    </span>
  );
}
