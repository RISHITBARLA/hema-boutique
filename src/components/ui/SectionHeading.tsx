interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2';
  align?: 'center' | 'left';
  tone?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  as = 'h2',
  align = 'center',
  tone = 'light',
  compact = false,
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isDark = tone === 'dark';
  const HeadingTag = as;

  return (
    <div
      className={[
        isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {eyebrow ? (
        <p
          className={[
            'mb-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-[11px]',
            isDark ? 'text-gold-light' : 'text-maroon/80',
          ].join(' ')}
        >
          {eyebrow}
        </p>
      ) : null}

      <HeadingTag
        className={[
          compact
            ? 'font-serif text-2xl font-semibold leading-tight tracking-tight sm:text-3xl'
            : 'font-serif text-2xl font-semibold leading-[1.15] tracking-tight sm:text-3xl lg:text-4xl',
          isDark ? 'text-gold-light' : 'text-ink',
        ].join(' ')}
      >
        {title}
      </HeadingTag>

      {subtitle ? (
        <p
          className={[
            'mt-2 text-xs leading-relaxed sm:text-sm',
            isDark ? 'text-ivory/85' : 'text-ink-muted',
          ].join(' ')}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
