import React from 'react'

export interface ChipProps {
  /** Chip style */
  variant?: 'filled' | 'outlined' | 'tonal'
  /** Color */
  color?: 'primary' | 'default' | 'success' | 'warning' | 'danger'
  /** Small icon or character on left */
  icon?: React.ReactNode
  /** Removable chip — shows × button */
  removable?: boolean
  /** Remove callback */
  onRemove?: () => void
  /** Clickable chip */
  onClick?: React.MouseEventHandler<HTMLSpanElement>
  /** Content */
  children?: React.ReactNode
  /** Additional class */
  className?: string
}

const colorMap: Record<string, { filled: React.CSSProperties; outlined: React.CSSProperties; tonal: React.CSSProperties }> = {
  primary: {
    filled:   { background: 'var(--rxjs-color-primary, #c2185b)', color: '#fff' },
    outlined: { background: 'transparent', color: 'var(--rxjs-color-primary, #c2185b)', border: '1.5px solid var(--rxjs-color-primary, #c2185b)' },
    tonal:    { background: 'var(--rxjs-pink-100, #f8bbd0)', color: 'var(--rxjs-pink-800, #ad1457)' },
  },
  default: {
    filled:   { background: 'var(--rxjs-gray-700, #616161)', color: '#fff' },
    outlined: { background: 'transparent', color: 'var(--rxjs-gray-700, #616161)', border: '1.5px solid var(--rxjs-gray-400, #bdbdbd)' },
    tonal:    { background: 'var(--rxjs-gray-200, #eee)', color: 'var(--rxjs-gray-800, #424242)' },
  },
  success: {
    filled:   { background: '#388e3c', color: '#fff' },
    outlined: { background: 'transparent', color: '#2e7d32', border: '1.5px solid #a5d6a7' },
    tonal:    { background: '#e8f5e9', color: '#1b5e20' },
  },
  warning: {
    filled:   { background: '#f57f17', color: '#fff' },
    outlined: { background: 'transparent', color: '#e65100', border: '1.5px solid #ffe082' },
    tonal:    { background: '#fff8e1', color: '#e65100' },
  },
  danger: {
    filled:   { background: 'var(--rxjs-red-700, #d32f2f)', color: '#fff' },
    outlined: { background: 'transparent', color: 'var(--rxjs-red-700, #d32f2f)', border: '1.5px solid #ef9a9a' },
    tonal:    { background: '#ffebee', color: 'var(--rxjs-red-800, #c62828)' },
  },
}

/** Compact interactive label for filtering, tagging, or selection. */
export function Chip({
  variant = 'tonal',
  color = 'primary',
  icon,
  removable = false,
  onRemove,
  onClick,
  children,
  className,
}: ChipProps) {
  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    height: 28,
    padding: '0 10px',
    borderRadius: 9999,
    fontSize: 12,
    fontWeight: 500,
    fontFamily: 'var(--rxjs-font-sans, Roboto, sans-serif)',
    border: '1.5px solid transparent',
    cursor: onClick ? 'pointer' : 'default',
    userSelect: 'none',
    lineHeight: 1,
    transition: 'opacity 0.15s',
    ...colorMap[color][variant],
  }

  return (
    <span style={style} onClick={onClick} className={className}>
      {icon && <span style={{ display: 'flex', alignItems: 'center', fontSize: 14 }}>{icon}</span>}
      {children}
      {removable && (
        <button
          onClick={(e) => { e.stopPropagation(); onRemove?.() }}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', opacity: 0.7, padding: '0 0 0 2px', fontSize: 14, lineHeight: 1, display: 'flex', alignItems: 'center' }}
          aria-label="Remove"
        >
          ×
        </button>
      )}
    </span>
  )
}
