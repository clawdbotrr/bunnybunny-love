import type { HTMLAttributes, ReactNode } from 'react';

interface SurfaceCardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  variant?: 'default' | 'gift' | 'glow' | 'panel';
  as?: 'article' | 'section' | 'div';
}

export function SurfaceCard({
  children,
  variant = 'default',
  as = 'article',
  className = '',
  ...props
}: SurfaceCardProps) {
  const Component = as;
  const classes = `surface-card surface-card--${variant} ${className}`.trim();

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
