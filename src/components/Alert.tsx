import React from 'react'

export interface AlertProps {
  /** Semantic type */
  type?: 'info' | 'success' | 'warning' | 'error' | 'primary'
  /** Alert title */
  title?: string
  /** Dismissible alert */
  dismissible?: boolean
  /** Dismiss callback */
  onDismiss?: () => void
  /** Content */
  children?: React.ReactNode
  /** Additional class */
  className?: string
}

const typeMap: Record<string, { bg: string; border: string; color: string; icon: string }> = {
  primary: { bg: 'var(--rxjs-pink-50, #fce4ec)', border: 'var(--rxjs-color-primary, #c2185b)', color: 'var(--rxjs-pink-900, #880e4f)', icon: 'ℹ' },
  info:    { bg: '#e3f2fd', border: '#1976d2', color: '#0d47a1', icon: 'ℹ' },
  success: { bg: '#e8f5e9', border: '#388e3c', color: '#1b5e20', icon: '✓' },
  warning: { bg: '#fff8e1', border: '#f9a825', color: '#e65100', icon: '⚠' },
  error:   { bg: '#ffebee', border: 'var(--rxjs-red-700, #d32f2f)', color: 'var(--rxjs-red-800, #c62828)', icon: '✕' },
}

/** Contextual feedback message. Use `primary` for RxJS-branded callouts. */
export function Alert({
  type = 'info',
  title,
  dismissible = false,
  onDismiss,
  children,
  className,
}: AlertProps) {
  const [dismissed, setDismissed] = React.useState(false)
  if (dismissed) return null

  const t = typeMap[type]

  return (
    <div
      role="alert"
      style={{
        fontFamily: 'var(--rxjs-font-sans, Roboto, sans-serif)',
        display: 'flex',
        gap: 12,
        padding: '14px 16px',
        borderRadius: 'var(--rxjs-radius-md, 6px)',
        borderLeft: `4px solid ${t.border}`,
        background: t.bg,
        color: t.color,
      }}
      className={className}
    >
      <span style={{ fontSize: 16, lineHeight: '22px', flexShrink: 0 }}>{t.icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div style={{ fontWeight: 600, marginBottom: children ? 4 : 0, fontSize: 14 }}>{title}</div>}
        {children && <div style={{ fontSize: 14, lineHeight: '20px' }}>{children}</div>}
      </div>
      {dismissible && (
        <button
          onClick={() => { setDismissed(true); onDismiss?.() }}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', opacity: 0.6, fontSize: 18, lineHeight: 1, padding: 0 }}
          aria-label="Dismiss"
        >
          ×
        </button>
      )}
    </div>
  )
}
