import type { ReactNode } from 'react';

interface RibbonTagProps {
  children: ReactNode;
  tone?: 'accent' | 'muted' | 'glow' | 'locked' | 'opened';
}

export function RibbonTag({ children, tone = 'accent' }: RibbonTagProps) {
  return <span className={`ribbon-tag ribbon-tag--${tone}`}>{children}</span>;
}
