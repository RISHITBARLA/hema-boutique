import { Link } from 'react-router-dom';

interface CategoryPillProps {
  label: string;
  active?: boolean;
  tone?: 'default' | 'peach';
  layoutId?: string;
  count?: number;
  to?: string;
  onClick?: () => void;
  className?: string;
}

export function CategoryPill({
  label,
  active = false,
  tone = 'default',
  count,
  to,
  onClick,
  className = '',
}: CategoryPillProps) {
  const isWarm = tone === 'peach';

  const surfaceClasses = active
    ? 'bg-maroon border-maroon text-gold-light shadow-sm'
    : isWarm
      ? 'bg-ivory-surface text-ink border-gold/40 hover:bg-gold-hairline/50 hover:border-gold'
      : 'bg-white text-ink border-gold-hairline hover:border-gold hover:bg-ivory-surface';

  const classes = [
    'relative inline-flex min-h-[36px] sm:min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1',
    surfaceClasses,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{label}</span>
      {typeof count === 'number' ? (
        <span
          className={[
            'rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none',
            active
              ? 'bg-gold text-ink'
              : isWarm
                ? 'bg-white/90 text-maroon'
                : 'bg-ivory-surface text-ink-muted',
          ].join(' ')}
        >
          {count}
        </span>
      ) : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} aria-current={active ? 'page' : undefined}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={classes}
    >
      {content}
    </button>
  );
}
