import React from 'react'

export interface BadgeProps {
  /** Visual variant */
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
  /** Size */
  size?: 'sm' | 'md'
  /** Pill shape (fully rounded) */
  pill?: boolean
  /** Dot indicator only — hides children */
  dot?: boolean
  /** Content */
  children?: React.ReactNode
  /** Additional class */
  className?: string
}

const variantStyles: Record<string, React.CSSProperties> = {
  default: { background: 'var(--rxjs-gray-200, #eee)', color: 'var(--rxjs-gray-800, #424242)' },
  primary: { background: 'var(--rxjs-pink-100, #f8bbd0)', color: 'var(--rxjs-pink-800, #ad1457)' },
  success: { background: '#e8f5e9', color: '#2e7d32' },
  warning: { background: '#fff8e1', color: '#f57f17' },
  danger:  { background: '#ffebee', color: 'var(--rxjs-red-800, #c62828)' },
  info:    { background: '#e3f2fd', color: '#1565c0' },
}

/** Compact label for status, categories, or metadata. */
export function Badge({
  variant = 'default',
  size = 'md',
  pill = false,
  dot = false,
  children,
  className,
}: BadgeProps) {
  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    fontFamily: 'var(--rxjs-font-sans, Roboto, sans-serif)',
    fontWeight: 500,
    lineHeight: 1,
    padding: dot ? 0 : (size === 'sm' ? '2px 6px' : '4px 10px'),
    fontSize: size === 'sm' ? 11 : 12,
    letterSpacing: '0.04em',
    textTransform: 'uppercase' as const,
    borderRadius: (pill || dot) ? 9999 : 4,
    ...variantStyles[variant],
  }

  if (dot) {
    return (
      <span style={{ ...style, width: size === 'sm' ? 8 : 10, height: size === 'sm' ? 8 : 10 }} className={className} />
    )
  }

  return (
    <span style={style} className={className}>
      {children}
    </span>
  )
}
