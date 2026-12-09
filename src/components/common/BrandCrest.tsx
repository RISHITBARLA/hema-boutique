interface BrandCrestProps {
  brandName?: string;
  tone?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export function BrandCrest({
  brandName = 'HEMA BOUTIQUE',
  tone = 'light',
  compact = false,
  className = '',
}: BrandCrestProps) {
  const isDarkBg = tone === 'dark';

  return (
    <div className={['inline-flex items-center gap-3', className].filter(Boolean).join(' ')}>
      <svg
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className={compact ? 'h-8 w-8 shrink-0' : 'h-10 w-10 shrink-0'}
      >
        <circle
          cx="22"
          cy="22"
          r="20"
          stroke={isDarkBg ? '#E6C981' : '#C8A24A'}
          strokeWidth="1.2"
        />
        <circle
          cx="22"
          cy="22"
          r="16.5"
          stroke={isDarkBg ? '#C8A24A' : '#4A0E17'}
          strokeOpacity={isDarkBg ? '0.55' : '0.28'}
          strokeWidth="0.9"
          strokeDasharray="2.5 2.5"
        />
        <path
          d="M22 10.5c3.2 4.8 5.2 8.2 5.2 12 0 3.7-2.2 6.8-5.2 8.2-3-1.4-5.2-4.5-5.2-8.2 0-3.8 2-7.2 5.2-12Z"
          stroke={isDarkBg ? '#E6C981' : '#4A0E17'}
          strokeWidth="1.3"
          fill={isDarkBg ? '#C8A24A' : '#C8A24A'}
          fillOpacity="0.16"
        />
        <path
          d="M14.2 24.4c3.4-.9 6.2.5 7.8 3.6 1.6-3.1 4.4-4.5 7.8-3.6-1.4 3.4-3.8 5.8-7.8 6.4-4-.6-6.4-3-7.8-6.4Z"
          stroke="#C8A24A"
          strokeWidth="1.2"
          fill="none"
        />
        <circle cx="22" cy="21" r="1.6" fill={isDarkBg ? '#E6C981' : '#C8A24A'} />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={[
            'font-serif font-semibold uppercase tracking-[0.2em]',
            compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl',
            isDarkBg ? 'text-gold-light' : 'text-ink',
          ].join(' ')}
        >
          {brandName}
        </span>
        <span
          className={[
            'mt-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.26em]',
            isDarkBg ? 'text-ivory/75' : 'text-ink-muted',
          ].join(' ')}
        >
          Maggam • Aari • Bridal
        </span>
      </div>
    </div>
  );
}
