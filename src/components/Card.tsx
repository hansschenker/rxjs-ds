import React from 'react'

export interface CardProps {
  /** Elevation level */
  elevation?: 'flat' | 'raised' | 'outlined'
  /** Extra padding */
  padding?: 'none' | 'sm' | 'md' | 'lg'
  /** Accent border on left edge (pink primary) */
  accent?: boolean
  /** Clickable / interactive card */
  interactive?: boolean
  /** Card header slot */
  header?: React.ReactNode
  /** Card footer slot */
  footer?: React.ReactNode
  /** Content */
  children?: React.ReactNode
  /** Additional class */
  className?: string
  /** Click handler */
  onClick?: React.MouseEventHandler<HTMLDivElement>
}

const paddingMap: Record<string, string> = {
  none: '0',
  sm: '12px',
  md: '20px',
  lg: '32px',
}

const elevationStyles: Record<string, React.CSSProperties> = {
  flat:     { background: 'var(--rxjs-gray-50, #fafafa)', border: '1px solid var(--rxjs-color-border, #e0e0e0)' },
  raised:   { background: '#fff', boxShadow: 'var(--rxjs-shadow-md, 0 4px 6px rgba(0,0,0,0.1))' },
  outlined: { background: '#fff', border: '1px solid var(--rxjs-color-border, #e0e0e0)' },
}

/** Content container with optional header and footer slots. */
export function Card({
  elevation = 'outlined',
  padding = 'md',
  accent = false,
  interactive = false,
  header,
  footer,
  children,
  className,
  onClick,
}: CardProps) {
  const pad = paddingMap[padding]
  const style: React.CSSProperties = {
    fontFamily: 'var(--rxjs-font-sans, Roboto, sans-serif)',
    borderRadius: 'var(--rxjs-radius-lg, 8px)',
    overflow: 'hidden',
    ...elevationStyles[elevation],
    ...(accent ? { borderLeft: '4px solid var(--rxjs-color-primary, #c2185b)' } : {}),
    ...(interactive ? { cursor: 'pointer', transition: 'box-shadow 0.2s' } : {}),
  }

  return (
    <div style={style} className={className} onClick={onClick}>
      {header && (
        <div style={{
          padding: pad,
          borderBottom: '1px solid var(--rxjs-color-border, #e0e0e0)',
          background: 'var(--rxjs-color-primary-bg, #fce4ec)',
          color: 'var(--rxjs-color-primary-dark, #ad1457)',
          fontWeight: 600,
          fontSize: 15,
        }}>
          {header}
        </div>
      )}
      <div style={{ padding: pad }}>
        {children}
      </div>
      {footer && (
        <div style={{
          padding: pad,
          borderTop: '1px solid var(--rxjs-color-border, #e0e0e0)',
          background: 'var(--rxjs-gray-50, #fafafa)',
          fontSize: 13,
          color: 'var(--rxjs-color-text-secondary, #757575)',
        }}>
          {footer}
        </div>
      )}
    </div>
  )
}
