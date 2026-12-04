import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  download?: boolean | string;
}

export function Button({
  variant = 'primary',
  size = 'md',
  as = 'button',
  href,
  target,
  rel,
  children,
  leftIcon,
  rightIcon,
  className = '',
  onClick,
  ...props
}: ButtonProps) {
  const base =
    'group inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none whitespace-nowrap';

  const sizes = {
    sm: 'px-4 py-2 text-xs tracking-wide',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 sm:px-7 py-3 sm:py-3.5 text-sm',
  };

  const variants = {
    primary:
      'bg-[#F5F5F5] text-[#080808] font-semibold hover:bg-white active:scale-[0.98] shadow-[0_0_30px_rgba(255,255,255,0.12)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]',
    secondary:
      'bg-[#141414] border border-white/[0.12] text-[#F5F5F5] hover:bg-[#1C1C1C] hover:border-white/25 active:scale-[0.98]',
    ghost:
      'text-[#969696] hover:text-[#F5F5F5] hover:bg-white/[0.05] active:scale-[0.98]',
    outline:
      'border border-white/20 text-[#F5F5F5] hover:bg-white/[0.06] hover:border-white/40 active:scale-[0.98]',
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (as === 'a' && href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
      >
        {leftIcon}
        <span>{children}</span>
        {rightIcon}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...props}>
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </button>
  );
}
