import type { ReactNode } from 'react';

interface PageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function PageShell({ eyebrow, title, description, actions, aside, children, className = '' }: PageShellProps) {
  return (
    <section className={`page-shell ${className}`.trim()}>
      <div className="page-shell__intro">
        <div className="page-shell__copy">
          <p className="page-shell__eyebrow">{eyebrow}</p>
          <h1 className="page-shell__title">{title}</h1>
          <p className="page-shell__description">{description}</p>
          {actions ? <div className="page-shell__actions">{actions}</div> : null}
        </div>

        {aside ? <div className="page-shell__aside">{aside}</div> : null}
      </div>

      {children ? <div className="page-shell__body">{children}</div> : null}
    </section>
  );
}
