import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface SoftButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

export function SoftButton({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: SoftButtonProps) {
  const classes = `soft-button soft-button--${variant} ${className}`.trim();

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
