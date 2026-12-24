import type { ReactNode } from 'react';
import './components.css';

export interface StudyCardProps {
  as?: 'section' | 'article' | 'div';
  level?: 1 | 2;
  title?: string;
  badge?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function StudyCard({
  as: Tag = 'section',
  level = 1,
  title,
  badge,
  actions,
  footer,
  className,
  children,
}: StudyCardProps) {
  const classes = ['gy-card', level === 2 ? 'gy-card--level-2' : '', className ?? '']
    .filter(Boolean)
    .join(' ');
  const hasHeader = Boolean(title || badge || actions);

  return (
    <Tag className={classes}>
      {hasHeader && (
        <div className="gy-card__header">
          <div>
            {title && <h3 className="gy-card__title">{title}</h3>}
            {badge}
          </div>
          {actions}
        </div>
      )}
      <div className="gy-card__body">{children}</div>
      {footer && <div className="gy-card__footer">{footer}</div>}
    </Tag>
  );
}
