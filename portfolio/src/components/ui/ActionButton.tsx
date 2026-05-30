import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import Magnetic from '../interactive/Magnetic';

type Base = {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  glowClass?: string;
};

type ButtonProps = Base & {
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
};

type AnchorProps = Base & {
  href: string;
  download?: boolean;
  external?: boolean;
};

const base =
  'inline-flex items-center justify-center gap-2 font-semibold transition-colors touch-manipulation max-w-full box-border';

const variants = {
  primary:
    'px-4 py-3 sm:px-8 sm:py-4 rounded-2xl sm:rounded-full text-xs sm:text-sm bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg',
  secondary:
    'btn-secondary-themed px-4 py-3 sm:px-8 sm:py-4 rounded-2xl sm:rounded-full text-xs sm:text-sm border border-white/15 glass hover:bg-white/10 text-white',
  ghost:
    'btn-ghost-themed px-3 py-2 rounded-xl text-[11px] sm:text-xs font-medium glass border border-white/10 hover:bg-white/10 text-white/90',
  icon: 'btn-ghost-themed w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl glass border border-white/10 hover:bg-white/15 text-white',
};

export function ActionButton({
  children,
  className = '',
  icon,
  glowClass = '',
  onClick,
  type = 'button',
  disabled,
  variant = 'primary',
}: ButtonProps & { variant?: keyof typeof variants }) {
  return (
    <Magnetic className="w-full sm:w-auto" strength={0.28}>
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        data-cursor="interactive"
        className={`${base} ${variants[variant]} w-full sm:w-auto ${glowClass} ${className} disabled:opacity-50`}
      >
        {icon}
        <span className="truncate">{children}</span>
      </button>
    </Magnetic>
  );
}

export function ActionLink({
  children,
  className = '',
  icon,
  glowClass = '',
  href,
  download,
  external = true,
  variant = 'primary',
}: AnchorProps & { variant?: keyof typeof variants }) {
  return (
    <Magnetic className="w-full sm:w-auto" strength={0.28}>
      <a
        href={href}
        download={download}
        target={external && !download ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        data-cursor="interactive"
        className={`${base} ${variants[variant]} w-full sm:w-auto ${glowClass} ${className}`}
      >
        {icon}
        <span className="truncate">{children}</span>
      </a>
    </Magnetic>
  );
}

export function RouterActionLink({
  to,
  children,
  className = '',
  icon,
  variant = 'ghost',
}: {
  to: string;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  variant?: keyof typeof variants;
}) {
  return (
    <Magnetic strength={0.22}>
      <Link to={to} data-cursor="interactive" className={`${base} ${variants[variant]} ${className}`}>
        {icon}
        <span className="truncate">{children}</span>
      </Link>
    </Magnetic>
  );
}

export function IconButton({
  href,
  onClick,
  label,
  children,
  className = '',
  disabled,
}: {
  href?: string;
  onClick?: () => void;
  label: string;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  const cls = `${variants.icon} ${base} ${disabled ? 'opacity-40 pointer-events-none' : ''} ${className}`;

  if (href && !disabled) {
    return (
      <Magnetic strength={0.35} hoverScale={1.08}>
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} data-cursor="interactive" className={cls}>
          {children}
        </a>
      </Magnetic>
    );
  }

  return (
    <Magnetic strength={0.35} hoverScale={1.08}>
      <button type="button" onClick={onClick} aria-label={label} disabled={disabled} data-cursor="interactive" className={cls}>
        {children}
      </button>
    </Magnetic>
  );
}
