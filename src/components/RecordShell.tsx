import type { ReactNode } from 'react';
import { RibbonTag } from './RibbonTag';

interface RecordShellProps {
  entryType: 'lyric' | 'demo';
  title: string;
  note: string;
  statusLabel: string;
  typeLabel?: string;
  dateLabel?: string;
  linkedLabel?: string | null;
  actions?: ReactNode;
  coverStyle?: {
    accent: string;
    secondary: string;
    angle: string;
    pattern: 'dots' | 'stripes' | 'halo';
  };
  visual?: ReactNode;
}

export function RecordShell({
  entryType,
  title,
  note,
  statusLabel,
  typeLabel,
  dateLabel,
  linkedLabel,
  actions,
  coverStyle,
  visual,
}: RecordShellProps) {
  return (
    <article
      className={`record-shell record-shell--${entryType} ${coverStyle ? `record-shell--${coverStyle.pattern}` : ''}`}
      style={
        coverStyle
          ? ({
              ['--cover-accent' as string]: coverStyle.accent,
              ['--cover-secondary' as string]: coverStyle.secondary,
              ['--cover-angle' as string]: coverStyle.angle,
            } as React.CSSProperties)
          : undefined
      }
    >
      <div className="record-shell__top">
        <RibbonTag tone={entryType === 'demo' ? 'glow' : 'accent'}>{statusLabel}</RibbonTag>
        {typeLabel ? <RibbonTag tone="muted">{typeLabel}</RibbonTag> : null}
      </div>

      <div className="record-shell__media" aria-hidden="true">
        <span className="record-shell__decor" />
        {visual ? <div className="record-shell__visual">{visual}</div> : null}
      </div>

      <div className="record-shell__copy">
        <h3>{title}</h3>
        {dateLabel ? <p className="record-shell__date">{dateLabel}</p> : null}
        <p>{note}</p>
        {linkedLabel ? <p>{linkedLabel}</p> : null}
        {actions ? <div className="unlock-actions">{actions}</div> : null}
      </div>
    </article>
  );
}
