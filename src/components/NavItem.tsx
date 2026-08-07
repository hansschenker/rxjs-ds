import React from 'react'

export interface NavItemProps {
  /** Display label */
  label: string
  /** Current active state */
  active?: boolean
  /** Nesting level (0 = top, 1 = section, 2 = subsection) */
  depth?: 0 | 1 | 2
  /** Left icon */
  icon?: React.ReactNode
  /** Expand/collapse for items with children */
  expanded?: boolean
  /** Has children (shows chevron) */
  hasChildren?: boolean
  /** Toggle expand */
  onToggle?: () => void
  /** Navigate callback */
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  /** Additional class */
  className?: string
}

/** Sidebar navigation item with active state, depth, and collapse support. */
export function NavItem({
  label,
  active = false,
  depth = 0,
  icon,
  expanded = false,
  hasChildren = false,
  onToggle,
  onClick,
  className,
}: NavItemProps) {
  const paddingLeft = 12 + depth * 16

  const style: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    width: '100%',
    padding: `8px 12px 8px ${paddingLeft}px`,
    fontSize: 14,
    fontFamily: 'var(--rxjs-font-sans, Roboto, sans-serif)',
    fontWeight: active ? 600 : 400,
    color: active ? 'var(--rxjs-color-primary, #c2185b)' : 'var(--rxjs-gray-800, #424242)',
    background: active ? 'var(--rxjs-pink-50, #fce4ec)' : 'transparent',
    border: 'none',
    borderLeft: active ? '3px solid var(--rxjs-color-primary, #c2185b)' : '3px solid transparent',
    borderRadius: '0 4px 4px 0',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'background 0.15s, color 0.15s',
  }

  return (
    <button style={style} className={className} onClick={onClick ?? onToggle}>
      {icon && <span style={{ display: 'flex', flexShrink: 0, fontSize: 16, color: active ? 'var(--rxjs-color-primary, #c2185b)' : 'var(--rxjs-gray-500, #9e9e9e)' }}>{icon}</span>}
      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</span>
      {hasChildren && (
        <span style={{ fontSize: 12, opacity: 0.6, transform: expanded ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }}>›</span>
      )}
    </button>
  )
}
