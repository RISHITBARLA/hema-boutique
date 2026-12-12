interface BrandCrestProps {
  brandName?: string;
  tone?: 'light' | 'dark';
  layout?: 'horizontal' | 'stacked';
  compact?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

export function BrandCrest({
  brandName = 'HEMA BOUTIQUE',
  tone = 'light',
  layout = 'horizontal',
  compact = false,
  showSubtitle = false,
  className = '',
}: BrandCrestProps) {
  const isDarkBg = tone === 'dark';
  const isStacked = layout === 'stacked';

  const emblem = (
    <svg
      viewBox="0 0 64 28"
      fill="none"
      aria-hidden="true"
      className={
        isStacked
          ? 'h-6 w-14 shrink-0 sm:h-7 sm:w-16'
          : compact
            ? 'h-5 w-11 shrink-0'
            : 'h-6 w-12 shrink-0'
      }
    >
      {/* Royal lotus & ornamental scroll motif matching Concept 1 crest */}
      <path
        d="M8 19c5 0 9-3 12-7-2.5 5-6 8-12 8.5M56 19c-5 0-9-3-12-7 2.5 5 6 8 12 8.5"
        stroke={isDarkBg ? '#E6C981' : '#C8A24A'}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M32 3.5c2.7 4 4.4 7 4.4 10.2 0 3.2-1.8 5.6-4.4 6.8-2.6-1.2-4.4-3.6-4.4-6.8 0-3.2 1.7-6.2 4.4-10.2Z"
        stroke={isDarkBg ? '#E6C981' : '#C8A24A'}
        strokeWidth="1.35"
        fill={isDarkBg ? '#E6C981' : '#C8A24A'}
        fillOpacity="0.2"
      />
      <path
        d="M21 15c3.5-.8 6.4.4 8.2 3.2M43 15c-3.5-.8-6.4.4-8.2 3.2"
        stroke={isDarkBg ? '#E6C981' : '#C8A24A'}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="32" cy="12.5" r="1.4" fill={isDarkBg ? '#E6C981' : '#4A0E17'} />
      <circle cx="15.5" cy="19.5" r="1.2" fill={isDarkBg ? '#C8A24A' : '#C8A24A'} />
      <circle cx="48.5" cy="19.5" r="1.2" fill={isDarkBg ? '#C8A24A' : '#C8A24A'} />
    </svg>
  );

  return (
    <div
      className={[
        'inline-flex items-center',
        isStacked ? 'flex-col text-center gap-0.5' : 'flex-row gap-2.5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {emblem}

      <div className="flex flex-col leading-none">
        <span
          className={[
            'font-serif font-semibold uppercase',
            compact
              ? 'text-base tracking-[0.14em] sm:text-xl sm:tracking-[0.18em]'
              : isStacked
                ? 'text-base tracking-[0.14em] sm:text-[26px] sm:tracking-[0.18em]'
                : 'text-lg tracking-[0.16em] sm:text-2xl sm:tracking-[0.18em]',
            isDarkBg ? 'text-gold-light' : 'text-ink',
          ].join(' ')}
        >
          {brandName}
        </span>

        {showSubtitle ? (
          <span
            className={[
              'mt-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.24em]',
              isDarkBg ? 'text-ivory/75' : 'text-ink-muted',
            ].join(' ')}
          >
            Maggam • Aari • Bridal
          </span>
        ) : null}
      </div>
    </div>
  );
}
