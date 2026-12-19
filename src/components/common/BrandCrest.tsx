type BrandCrestSize = 'header' | 'drawer' | 'footer' | 'card' | 'compact';

interface BrandCrestProps {
  brandName?: string;
  tone?: 'light' | 'dark';
  size?: BrandCrestSize;
  layout?: 'horizontal' | 'stacked';
  compact?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<BrandCrestSize, string> = {
  header: 'h-[56px] w-auto sm:h-[68px] lg:h-[78px]',
  drawer: 'h-14 w-auto',
  footer: 'h-24 w-auto sm:h-28',
  card: 'h-24 w-auto sm:h-28',
  compact: 'h-11 w-auto sm:h-12',
};

export function BrandCrest({
  brandName = 'HEMA BOUTIQUE',
  tone = 'light',
  size,
  compact = false,
  className = '',
}: BrandCrestProps) {
  const isDarkBg = tone === 'dark';
  const resolvedSize: BrandCrestSize = size ?? (compact ? 'compact' : 'header');

  const webpSrc = isDarkBg
    ? '/brand/hemaas-logo-gold.webp'
    : '/brand/hemaas-logo-ivory.webp';
  const pngSrc = isDarkBg
    ? '/brand/hemaas-logo-gold.png'
    : '/brand/hemaas-logo-ivory.png';

  const depthFilter = isDarkBg
    ? 'drop-shadow-[0_4px_14px_rgba(24,3,7,0.55)]'
    : 'drop-shadow-[0_2px_8px_rgba(74,14,23,0.08)]';

  return (
    <span
      className={[
        'inline-flex shrink-0 select-none items-center justify-center',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <picture className="inline-flex items-center justify-center">
        <source srcSet={webpSrc} type="image/webp" />
        <img
          src={pngSrc}
          alt={`${brandName} — Hemaas Boutique Crest`}
          width={1015}
          height={792}
          loading="eager"
          decoding="async"
          draggable={false}
          className={[
            'object-contain object-center transition-opacity duration-200',
            SIZE_CLASSES[resolvedSize],
            depthFilter,
          ].join(' ')}
        />
      </picture>
    </span>
  );
}
