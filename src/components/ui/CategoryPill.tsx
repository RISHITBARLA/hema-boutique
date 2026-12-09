import { Link } from 'react-router-dom';

interface CategoryPillProps {
  label: string;
  active?: boolean;
  count?: number;
  to?: string;
  onClick?: () => void;
  className?: string;
}

export function CategoryPill({
  label,
  active = false,
  count,
  to,
  onClick,
  className = '',
}: CategoryPillProps) {
  const classes = [
    'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium tracking-[0.04em] transition-all duration-200 border whitespace-nowrap',
    active
      ? 'bg-maroon text-ivory border-gold shadow-sm'
      : 'bg-white text-ink border-gold-hairline hover:border-gold hover:bg-ivory-surface',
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
            active ? 'bg-gold text-ink' : 'bg-ivory-surface text-ink-muted',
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
