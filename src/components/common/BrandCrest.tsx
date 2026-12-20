type BrandCrestSize = 'header' | 'headerCompact' | 'drawer' | 'footer' | 'card' | 'compact';
type BrandCrestVariant = 'full' | 'mark';

interface BrandCrestProps {
  brandName?: string;
  tone?: 'light' | 'dark';
  variant?: BrandCrestVariant;
  size?: BrandCrestSize;
  layout?: 'horizontal' | 'stacked';
  compact?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<BrandCrestSize, string> = {
  header: 'h-[58px] w-auto sm:h-[68px] lg:h-[78px]',
  headerCompact: 'h-10 w-10 sm:h-11 sm:w-11',
  drawer: 'h-12 w-12',
  footer: 'h-24 w-auto sm:h-28',
  card: 'h-24 w-auto sm:h-28',
  compact: 'h-9 w-9 sm:h-10 sm:w-10',
};

export function BrandCrest({
  brandName = 'HEMA BOUTIQUE',
  tone = 'light',
  variant,
  size,
  compact = false,
  className = '',
}: BrandCrestProps) {
  const isDarkBg = tone === 'dark';
  const resolvedVariant: BrandCrestVariant =
    variant ?? (compact ? 'mark' : 'full');
  const resolvedSize: BrandCrestSize =
    size ?? (compact ? 'compact' : resolvedVariant === 'mark' ? 'headerCompact' : 'header');

  const baseName =
    resolvedVariant === 'mark'
      ? isDarkBg
        ? 'hemaas-emblem-gold'
        : 'hemaas-emblem-maroon'
      : isDarkBg
        ? 'hemaas-logo-gold'
        : 'hemaas-logo-maroon';

  const imgWidth = resolvedVariant === 'mark' ? 712 : 1015;
  const imgHeight = resolvedVariant === 'mark' ? 712 : 792;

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
        <source srcSet={`/brand/${baseName}.webp`} type="image/webp" />
        <img
          src={`/brand/${baseName}.png`}
          alt={
            resolvedVariant === 'mark'
              ? `${brandName} emblem`
              : `${brandName} — Hemaas Boutique`
          }
          width={imgWidth}
          height={imgHeight}
          loading="eager"
          decoding="async"
          draggable={false}
          className={[
            'object-contain object-center transition-[height,width,opacity] duration-200',
            SIZE_CLASSES[resolvedSize],
          ].join(' ')}
        />
      </picture>
    </span>
  );
}
