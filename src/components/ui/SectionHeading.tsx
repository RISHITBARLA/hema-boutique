interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'light',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isDark = tone === 'dark';

  return (
    <div
      className={[
        isCentered ? 'mx-auto text-center max-w-2xl' : 'text-left max-w-2xl',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {eyebrow ? (
        <p
          className={[
            'text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] mb-2.5',
            isDark ? 'text-gold-light' : 'text-gold',
          ].join(' ')}
        >
          {eyebrow}
        </p>
      ) : null}

      <h2
        className={[
          'font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] tracking-tight',
          isDark ? 'text-gold-light' : 'text-ink',
        ].join(' ')}
      >
        {title}
      </h2>

      <div
        aria-hidden="true"
        className={[
          'mt-4 flex items-center gap-3',
          isCentered ? 'justify-center' : 'justify-start',
        ].join(' ')}
      >
        <span className="h-px w-10 bg-gold/65" />
        <span className="h-2 w-2 rotate-45 border border-gold bg-transparent" />
        <span className="h-px w-10 bg-gold/65" />
      </div>

      {subtitle ? (
        <p
          className={[
            'mt-4 text-sm sm:text-base leading-relaxed',
            isDark ? 'text-ivory/85' : 'text-ink-muted',
          ].join(' ')}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
