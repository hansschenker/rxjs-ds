import React from 'react'

export interface ButtonProps {
  /** Visual variant */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  /** Size */
  size?: 'sm' | 'md' | 'lg'
  /** Disabled state */
  disabled?: boolean
  /** Loading state */
  loading?: boolean
  /** Full-width block button */
  fullWidth?: boolean
  /** Left icon element */
  startIcon?: React.ReactNode
  /** Right icon element */
  endIcon?: React.ReactNode
  /** Click handler */
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  /** Button type */
  type?: 'button' | 'submit' | 'reset'
  /** Content */
  children?: React.ReactNode
  /** Additional class */
  className?: string
}

const styles: Record<string, React.CSSProperties> = {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    fontFamily: 'var(--rxjs-font-sans, Roboto, sans-serif)',
    fontWeight: 500,
    letterSpacing: '0.02em',
    border: '2px solid transparent',
    borderRadius: 'var(--rxjs-radius-md, 6px)',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'background 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s',
    whiteSpace: 'nowrap',
    userSelect: 'none',
  },
}

const sizeMap: Record<string, React.CSSProperties> = {
  sm: { height: 32, padding: '0 12px', fontSize: 13 },
  md: { height: 40, padding: '0 20px', fontSize: 14 },
  lg: { height: 48, padding: '0 28px', fontSize: 16 },
}

const variantMap: Record<string, React.CSSProperties> = {
  primary: {
    background: 'var(--rxjs-color-primary, #c2185b)',
    color: '#fff',
    borderColor: 'var(--rxjs-color-primary, #c2185b)',
  },
  secondary: {
    background: 'var(--rxjs-pink-50, #fce4ec)',
    color: 'var(--rxjs-color-primary, #c2185b)',
    borderColor: 'var(--rxjs-pink-50, #fce4ec)',
  },
  outline: {
    background: 'transparent',
    color: 'var(--rxjs-color-primary, #c2185b)',
    borderColor: 'var(--rxjs-color-primary, #c2185b)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--rxjs-color-primary, #c2185b)',
    borderColor: 'transparent',
  },
  danger: {
    background: 'var(--rxjs-color-accent, #d32f2f)',
    color: '#fff',
    borderColor: 'var(--rxjs-color-accent, #d32f2f)',
  },
}

/** Primary action element. Use `primary` for the main CTA and `outline` for secondary actions. */
export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  startIcon,
  endIcon,
  onClick,
  type = 'button',
  children,
  className,
}: ButtonProps) {
  const style: React.CSSProperties = {
    ...styles.base,
    ...sizeMap[size],
    ...variantMap[variant],
    ...(fullWidth ? { width: '100%' } : {}),
    ...(disabled || loading ? { opacity: 0.55, cursor: 'not-allowed' } : {}),
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      style={style}
      className={className}
    >
      {loading && (
        <span style={{ display: 'inline-block', width: 14, height: 14, border: '2px solid currentColor', borderTopColor: 'transparent', borderRadius: '50%', animation: 'rxjs-spin 0.6s linear infinite' }} />
      )}
      {!loading && startIcon}
      {children}
      {endIcon}
    </button>
  )
}
