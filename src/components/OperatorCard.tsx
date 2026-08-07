import React from 'react'

export interface OperatorCardProps {
  /** Operator name, e.g. "map", "filter", "switchMap" */
  name: string
  /** Category, e.g. "Transformation", "Filtering", "Creation" */
  category?: string
  /** Short description */
  description?: string
  /** Code example string */
  example?: string
  /** External docs link */
  href?: string
  /** Deprecated flag */
  deprecated?: boolean
  /** Additional class */
  className?: string
}

const categoryColors: Record<string, string> = {
  Transformation: '#e91e63',
  Filtering:      '#9c27b0',
  Creation:       '#3f51b5',
  Combination:    '#00897b',
  Error:          '#d32f2f',
  Utility:        '#f57c00',
  Conditional:    '#0288d1',
  Multicasting:   '#c2185b',
  Mathematical:   '#558b2f',
}

/** Documentation card for an RxJS operator — name, category, description, and code snippet. */
export function OperatorCard({
  name,
  category = 'Utility',
  description,
  example,
  href,
  deprecated = false,
  className,
}: OperatorCardProps) {
  const accentColor = categoryColors[category] ?? 'var(--rxjs-color-primary, #c2185b)'

  return (
    <div
      style={{
        fontFamily: 'var(--rxjs-font-sans, Roboto, sans-serif)',
        border: '1px solid var(--rxjs-color-border, #e0e0e0)',
        borderTop: `3px solid ${accentColor}`,
        borderRadius: 'var(--rxjs-radius-lg, 8px)',
        overflow: 'hidden',
        background: '#fff',
      }}
      className={className}
    >
      {/* Header */}
      <div style={{ padding: '14px 16px 10px', borderBottom: '1px solid var(--rxjs-gray-100, #f5f5f5)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{
            fontFamily: 'var(--rxjs-font-mono, "Roboto Mono", monospace)',
            fontSize: 15,
            fontWeight: 700,
            color: accentColor,
          }}>
            {name}()
          </span>
          {deprecated && (
            <span style={{ fontSize: 11, fontWeight: 500, padding: '2px 6px', borderRadius: 3, background: '#fff8e1', color: '#e65100' }}>
              DEPRECATED
            </span>
          )}
          <span style={{
            marginLeft: 'auto',
            fontSize: 11,
            fontWeight: 600,
            padding: '2px 8px',
            borderRadius: 9999,
            background: `${accentColor}1a`,
            color: accentColor,
            letterSpacing: '0.04em',
          }}>
            {category}
          </span>
        </div>
        {description && (
          <p style={{ margin: '8px 0 0', fontSize: 13, lineHeight: '20px', color: 'var(--rxjs-color-text-secondary, #757575)' }}>
            {description}
          </p>
        )}
      </div>
      {/* Code */}
      {example && (
        <div style={{
          padding: '12px 16px',
          background: 'var(--rxjs-color-code-bg, #1a1a2e)',
          color: 'var(--rxjs-color-code-text, #e0e0e0)',
          fontFamily: 'var(--rxjs-font-mono, "Roboto Mono", monospace)',
          fontSize: 12,
          lineHeight: '20px',
          whiteSpace: 'pre',
          overflowX: 'auto',
        }}>
          {example}
        </div>
      )}
      {/* Footer */}
      {href && (
        <div style={{ padding: '8px 16px', borderTop: '1px solid var(--rxjs-gray-100, #f5f5f5)' }}>
          <a href={href} style={{ fontSize: 12, color: accentColor, textDecoration: 'none', fontWeight: 500 }}>
            View docs →
          </a>
        </div>
      )}
    </div>
  )
}
