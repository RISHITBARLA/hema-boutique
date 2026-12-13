import { motion } from 'motion/react';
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
  layoutId,
  count,
  to,
  onClick,
  className = '',
}: CategoryPillProps) {
  const isPeach = tone === 'peach';

  const surfaceClasses = active
    ? 'border-[#C9A24B] text-gold-light shadow-[0_6px_18px_-4px_rgba(74,14,23,0.22)]'
    : isPeach
      ? 'bg-[#FDF0E6] text-ink border-[#C9A24B]/35 shadow-[0_2px_10px_-4px_rgba(74,14,23,0.08)] hover:bg-[#F9E2D2] hover:border-[#C9A24B]/65'
      : 'bg-white text-ink border-[#E8DDD0] hover:border-[#C9A24B]/65 hover:bg-ivory-surface';

  const classes = [
    'relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-[13px] font-medium tracking-[0.03em] whitespace-nowrap transition-[color,background-color,border-color,box-shadow] duration-200',
    surfaceClasses,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const activeHighlight = active ? (
    layoutId ? (
      <motion.span
        layoutId={layoutId}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        aria-hidden="true"
        className="absolute inset-0 -z-0 rounded-full bg-maroon"
      />
    ) : (
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-0 rounded-full bg-maroon"
      />
    )
  ) : null;

  const content = (
    <>
      {activeHighlight}
      <span className="relative z-10">{label}</span>
      {typeof count === 'number' ? (
        <span
          className={[
            'relative z-10 rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none',
            active
              ? 'bg-[#C9A24B] text-ink'
              : isPeach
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
