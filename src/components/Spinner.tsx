import React from 'react'

export interface SpinnerProps {
  /** Size */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** Color variant */
  color?: 'primary' | 'white' | 'inherit'
  /** Accessible label */
  label?: string
  /** Additional class */
  className?: string
}

const sizeMap: Record<string, number> = { sm: 16, md: 24, lg: 36, xl: 48 }
const colorMap: Record<string, string> = {
  primary: 'var(--rxjs-color-primary, #c2185b)',
  white:   '#ffffff',
  inherit: 'currentColor',
}

/** Circular loading spinner. */
export function Spinner({ size = 'md', color = 'primary', label = 'Loading…', className }: SpinnerProps) {
  const px = sizeMap[size]
  const clr = colorMap[color]
  const strokeW = size === 'sm' ? 2 : size === 'xl' ? 4 : 3

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      style={{ animation: 'rxjs-spin 0.8s linear infinite', display: 'block' }}
      aria-label={label}
      role="status"
      className={className}
    >
      <style>{`@keyframes rxjs-spin { to { transform: rotate(360deg) } }`}</style>
      <circle cx="12" cy="12" r="10" stroke={clr} strokeWidth={strokeW} strokeOpacity="0.25" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke={clr} strokeWidth={strokeW} strokeLinecap="round" />
    </svg>
  )
}
