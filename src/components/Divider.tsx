import React from 'react'

export interface DividerProps {
  /** Orientation */
  orientation?: 'horizontal' | 'vertical'
  /** Visual variant */
  variant?: 'full' | 'inset' | 'middle'
  /** Label centered on the divider */
  label?: string
  /** Accent color (primary magenta) */
  accent?: boolean
  /** Additional class */
  className?: string
}

/** Thin separator line between content sections. */
export function Divider({
  orientation = 'horizontal',
  variant = 'full',
  label,
  accent = false,
  className,
}: DividerProps) {
  const color = accent ? 'var(--rxjs-color-primary, #c2185b)' : 'var(--rxjs-color-border, #e0e0e0)'

  if (orientation === 'vertical') {
    return (
      <span
        style={{ display: 'inline-block', width: 1, height: '100%', background: color, flexShrink: 0 }}
        role="separator"
        aria-orientation="vertical"
        className={className}
      />
    )
  }

  const marginLeft = variant === 'inset' ? 72 : variant === 'middle' ? 16 : 0
  const marginRight = variant === 'middle' ? 16 : 0

  if (label) {
    return (
      <div
        role="separator"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginLeft,
          marginRight,
          fontFamily: 'var(--rxjs-font-sans, Roboto, sans-serif)',
        }}
        className={className}
      >
        <span style={{ flex: 1, height: 1, background: color }} />
        <span style={{ fontSize: 12, color: accent ? color : 'var(--rxjs-color-text-secondary, #757575)', fontWeight: 500, whiteSpace: 'nowrap' }}>{label}</span>
        <span style={{ flex: 1, height: 1, background: color }} />
      </div>
    )
  }

  return (
    <hr
      role="separator"
      style={{ border: 'none', borderTop: `1px solid ${color}`, marginLeft, marginRight, marginTop: 0, marginBottom: 0 }}
      className={className}
    />
  )
}
