import React from 'react'

export interface CodeBlockProps {
  /** Programming language for label */
  language?: string
  /** Show line numbers */
  lineNumbers?: boolean
  /** Highlighted line ranges, e.g. "1-3,5" */
  highlight?: string
  /** Filename or title shown in the header */
  filename?: string
  /** Copy-to-clipboard callback */
  onCopy?: () => void
  /** Code string */
  children: string
  /** Additional class */
  className?: string
}

/** Syntax-highlighted code container styled for RxJS documentation. */
export function CodeBlock({
  language = 'typescript',
  lineNumbers = false,
  filename,
  onCopy,
  children,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard?.writeText(children)
    }
    setCopied(true)
    onCopy?.()
    setTimeout(() => setCopied(false), 2000)
  }

  const lines = children.split('\n')

  return (
    <div
      style={{
        fontFamily: 'var(--rxjs-font-mono, "Roboto Mono", monospace)',
        borderRadius: 'var(--rxjs-radius-lg, 8px)',
        overflow: 'hidden',
        background: 'var(--rxjs-color-code-bg, #1a1a2e)',
        color: 'var(--rxjs-color-code-text, #e0e0e0)',
      }}
      className={className}
    >
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 16px',
        background: 'rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontFamily: 'inherit' }}>
          {filename || language}
        </span>
        <button
          onClick={handleCopy}
          style={{
            background: copied ? 'var(--rxjs-color-primary, #c2185b)' : 'rgba(255,255,255,0.1)',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            padding: '3px 10px',
            fontSize: 11,
            cursor: 'pointer',
            fontFamily: 'inherit',
            transition: 'background 0.2s',
          }}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      {/* Code body */}
      <div style={{ overflowX: 'auto', padding: '16px 0' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <tbody>
            {lines.map((line, i) => (
              <tr key={i}>
                {lineNumbers && (
                  <td style={{
                    width: 40,
                    textAlign: 'right' as const,
                    paddingRight: 16,
                    paddingLeft: 16,
                    color: 'rgba(255,255,255,0.25)',
                    fontSize: 12,
                    userSelect: 'none',
                    verticalAlign: 'top',
                  }}>
                    {i + 1}
                  </td>
                )}
                <td style={{ paddingLeft: lineNumbers ? 0 : 16, paddingRight: 16, fontSize: 14, lineHeight: '22px', whiteSpace: 'pre' }}>
                  {line || ' '}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
