import React from 'react'

export interface CalloutProps {
  /** Callout type — maps to a distinct color and icon */
  type?: 'tip' | 'note' | 'important' | 'warning' | 'caution'
  /** Override the auto-selected icon */
  icon?: React.ReactNode
  /** Callout heading */
  title?: string
  /** Content */
  children?: React.ReactNode
  /** Additional class */
  className?: string
}

const typeConfig: Record<string, { bg: string; border: string; color: string; label: string; icon: string }> = {
  tip:       { bg: '#e8f5e9', border: '#66bb6a', color: '#2e7d32', label: 'Tip', icon: '💡' },
  note:      { bg: 'var(--rxjs-pink-50, #fce4ec)', border: 'var(--rxjs-color-primary, #c2185b)', color: 'var(--rxjs-pink-900, #880e4f)', label: 'Note', icon: '📝' },
  important: { bg: '#ede7f6', border: '#7e57c2', color: '#4527a0', label: 'Important', icon: '⚡' },
  warning:   { bg: '#fff8e1', border: '#ffa726', color: '#e65100', label: 'Warning', icon: '⚠️' },
  caution:   { bg: '#ffebee', border: 'var(--rxjs-red-700, #d32f2f)', color: 'var(--rxjs-red-800, #c62828)', label: 'Caution', icon: '🚫' },
}

/** Documentation callout box — prominently highlights tips, notes, warnings. */
export function Callout({
  type = 'note',
  icon,
  title,
  children,
  className,
}: CalloutProps) {
  const cfg = typeConfig[type]

  return (
    <div
      style={{
        fontFamily: 'var(--rxjs-font-sans, Roboto, sans-serif)',
        padding: '16px 20px',
        borderRadius: 'var(--rxjs-radius-lg, 8px)',
        borderLeft: `5px solid ${cfg.border}`,
        background: cfg.bg,
        color: cfg.color,
      }}
      className={className}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontWeight: 700, fontSize: 14 }}>
        <span role="img" aria-label={cfg.label}>{icon ?? cfg.icon}</span>
        <span>{title ?? cfg.label}</span>
      </div>
      <div style={{ fontSize: 14, lineHeight: '22px' }}>{children}</div>
    </div>
  )
}
