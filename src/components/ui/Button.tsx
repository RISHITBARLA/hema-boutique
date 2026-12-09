import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant =
  | 'gold'
  | 'maroon'
  | 'emerald'
  | 'outline'
  | 'outlineLight'
  | 'ghost';

export type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = SharedButtonProps & {
  to: string;
  href?: never;
};

type AnchorButtonProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedButtonProps> & {
    href: string;
    to?: never;
  };

type NativeButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedButtonProps> & {
    to?: never;
    href?: never;
  };

export type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  gold: 'bg-gold text-ink border border-gold hover:bg-gold-light hover:border-gold-light shadow-sm',
  maroon:
    'bg-maroon text-ivory border border-maroon hover:bg-maroon-hover hover:border-maroon-hover shadow-sm',
  emerald:
    'bg-whatsapp-emerald text-white border border-whatsapp-emerald hover:bg-whatsapp-emerald-hover hover:border-whatsapp-emerald-hover shadow-sm',
  outline:
    'bg-transparent text-ink border border-gold-hairline hover:border-gold hover:bg-ivory-surface',
  outlineLight:
    'bg-transparent text-gold-light border border-gold/60 hover:border-gold-light hover:bg-white/5',
  ghost: 'bg-transparent text-ink border border-transparent hover:bg-ivory-surface',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs tracking-[0.1em]',
  md: 'px-5 py-2.5 text-xs sm:text-sm tracking-[0.1em]',
  lg: 'px-7 py-3.5 text-sm tracking-[0.12em]',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'maroon',
    size = 'md',
    fullWidth = false,
    leftIcon,
    rightIcon,
    children,
    className = '',
  } = props;

  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-sm font-sans font-semibold uppercase transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {leftIcon ? <span className="shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="shrink-0">{rightIcon}</span> : null}
    </>
  );

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {content}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const {
      variant: _v,
      size: _s,
      fullWidth: _fw,
      leftIcon: _li,
      rightIcon: _ri,
      children: _c,
      className: _cn,
      href,
      target,
      rel,
      ...anchorRest
    } = props;

    const computedRel = target === '_blank' ? rel ?? 'noopener noreferrer' : rel;

    return (
      <a href={href} target={target} rel={computedRel} className={classes} {...anchorRest}>
        {content}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    fullWidth: _fw,
    leftIcon: _li,
    rightIcon: _ri,
    children: _c,
    className: _cn,
    type = 'button',
    ...buttonRest
  } = props as NativeButtonProps;

  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
