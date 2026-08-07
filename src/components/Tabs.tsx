import React from 'react'

export interface TabItem {
  /** Unique key */
  key: string
  /** Tab label */
  label: string
  /** Disabled tab */
  disabled?: boolean
  /** Badge on the tab */
  badge?: string | number
}

export interface TabsProps {
  /** Tab definitions */
  tabs: TabItem[]
  /** Active tab key */
  activeTab?: string
  /** Tab change callback */
  onChange?: (key: string) => void
  /** Visual variant */
  variant?: 'underline' | 'pills' | 'contained'
  /** Additional class */
  className?: string
}

/** Tab navigation bar for switching between content sections. */
export function Tabs({ tabs, activeTab, onChange, variant = 'underline', className }: TabsProps) {
  const [internalActive, setInternalActive] = React.useState(tabs[0]?.key ?? '')
  const active = activeTab ?? internalActive

  const handleClick = (key: string) => {
    setInternalActive(key)
    onChange?.(key)
  }

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    fontFamily: 'var(--rxjs-font-sans, Roboto, sans-serif)',
    ...(variant === 'underline' ? { borderBottom: '2px solid var(--rxjs-color-border, #e0e0e0)', gap: 0 } : { gap: 4 }),
    ...(variant === 'contained' ? { background: 'var(--rxjs-gray-100, #f5f5f5)', borderRadius: 8, padding: 4 } : {}),
  }

  const tabStyle = (t: TabItem): React.CSSProperties => {
    const isActive = t.key === active
    if (variant === 'underline') {
      return {
        padding: '10px 16px',
        fontSize: 14,
        fontWeight: isActive ? 600 : 400,
        color: isActive ? 'var(--rxjs-color-primary, #c2185b)' : 'var(--rxjs-gray-600, #757575)',
        borderBottom: isActive ? '2px solid var(--rxjs-color-primary, #c2185b)' : '2px solid transparent',
        marginBottom: -2,
        background: 'none',
        border: 'none',
        cursor: t.disabled ? 'not-allowed' : 'pointer',
        opacity: t.disabled ? 0.5 : 1,
        whiteSpace: 'nowrap',
        display: 'flex', alignItems: 'center', gap: 6,
      }
    }
    if (variant === 'pills') {
      return {
        padding: '6px 16px',
        fontSize: 14,
        fontWeight: 500,
        borderRadius: 9999,
        background: isActive ? 'var(--rxjs-color-primary, #c2185b)' : 'transparent',
        color: isActive ? '#fff' : 'var(--rxjs-gray-700, #616161)',
        border: 'none',
        cursor: t.disabled ? 'not-allowed' : 'pointer',
        opacity: t.disabled ? 0.5 : 1,
        display: 'flex', alignItems: 'center', gap: 6,
      }
    }
    // contained
    return {
      padding: '6px 14px',
      fontSize: 13,
      fontWeight: 500,
      borderRadius: 6,
      background: isActive ? '#fff' : 'transparent',
      color: isActive ? 'var(--rxjs-color-primary, #c2185b)' : 'var(--rxjs-gray-600, #757575)',
      boxShadow: isActive ? 'var(--rxjs-shadow-sm)' : 'none',
      border: 'none',
      cursor: t.disabled ? 'not-allowed' : 'pointer',
      opacity: t.disabled ? 0.5 : 1,
      display: 'flex', alignItems: 'center', gap: 6,
    }
  }

  return (
    <div role="tablist" style={containerStyle} className={className}>
      {tabs.map((t) => (
        <button
          key={t.key}
          role="tab"
          aria-selected={t.key === active}
          disabled={t.disabled}
          onClick={() => !t.disabled && handleClick(t.key)}
          style={tabStyle(t)}
        >
          {t.label}
          {t.badge !== undefined && (
            <span style={{ background: t.key === active ? 'rgba(255,255,255,0.25)' : 'var(--rxjs-pink-100, #f8bbd0)', color: t.key === active ? '#fff' : 'var(--rxjs-pink-800, #ad1457)', borderRadius: 9999, padding: '0 6px', fontSize: 11, fontWeight: 600, lineHeight: '18px' }}>
              {t.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
