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
  gold: 'bg-gold text-ink border border-gold hover:bg-gold-light hover:border-gold-light shadow-[0_4px_14px_-4px_rgba(201,162,75,0.45)] hover:-translate-y-0.5',
  maroon:
    'bg-maroon text-ivory border border-maroon hover:bg-maroon-hover hover:border-maroon-hover shadow-[0_4px_16px_-4px_rgba(74,14,23,0.3)] hover:-translate-y-0.5',
  emerald:
    'bg-whatsapp-emerald text-white border border-whatsapp-emerald hover:bg-whatsapp-emerald-hover hover:border-whatsapp-emerald-hover shadow-[0_4px_14px_-4px_rgba(35,136,77,0.35)] hover:-translate-y-0.5',
  outline:
    'bg-transparent text-ink border border-[#C9A24B]/35 hover:border-[#C9A24B] hover:bg-ivory-surface hover:-translate-y-0.5',
  outlineLight:
    'bg-transparent text-gold-light border border-[#C9A24B]/60 hover:border-gold-light hover:bg-white/10 hover:-translate-y-0.5',
  ghost: 'bg-transparent text-ink border border-transparent hover:bg-ivory-surface',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-4 py-2 text-xs tracking-[0.08em]',
  md: 'min-h-[42px] px-5 py-2.5 text-xs sm:text-[13px] tracking-[0.09em]',
  lg: 'min-h-[46px] px-6 py-2.5 text-xs sm:text-sm tracking-[0.1em]',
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
    'inline-flex items-center justify-center gap-2 rounded-md font-sans font-semibold uppercase transition-[color,background-color,border-color,transform,box-shadow] duration-200 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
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
