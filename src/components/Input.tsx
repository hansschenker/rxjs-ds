import React from 'react'

export interface InputProps {
  /** Label text */
  label?: string
  /** Placeholder */
  placeholder?: string
  /** Input value */
  value?: string
  /** Default value (uncontrolled) */
  defaultValue?: string
  /** Change handler */
  onChange?: React.ChangeEventHandler<HTMLInputElement>
  /** Error state with message */
  error?: string
  /** Helper text */
  helper?: string
  /** Disabled */
  disabled?: boolean
  /** Input type */
  type?: 'text' | 'email' | 'password' | 'search' | 'url' | 'number'
  /** Left adornment */
  startAdornment?: React.ReactNode
  /** Right adornment */
  endAdornment?: React.ReactNode
  /** Full width */
  fullWidth?: boolean
  /** Additional class */
  className?: string
  /** Input id */
  id?: string
  /** Required */
  required?: boolean
}

/** Text input field with label, helper text, and error state. */
export function Input({
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  error,
  helper,
  disabled = false,
  type = 'text',
  startAdornment,
  endAdornment,
  fullWidth = false,
  className,
  id,
  required,
}: InputProps) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)

  const borderColor = error
    ? 'var(--rxjs-red-700, #d32f2f)'
    : 'var(--rxjs-color-border, #e0e0e0)'

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 4, width: fullWidth ? '100%' : undefined, fontFamily: 'var(--rxjs-font-sans, Roboto, sans-serif)' }} className={className}>
      {label && (
        <label htmlFor={inputId} style={{ fontSize: 13, fontWeight: 500, color: error ? 'var(--rxjs-red-700, #d32f2f)' : 'var(--rxjs-gray-800, #424242)' }}>
          {label}{required && <span style={{ color: 'var(--rxjs-color-primary, #c2185b)', marginLeft: 2 }}>*</span>}
        </label>
      )}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {startAdornment && (
          <span style={{ position: 'absolute', left: 10, color: 'var(--rxjs-gray-500, #9e9e9e)', display: 'flex' }}>{startAdornment}</span>
        )}
        <input
          id={inputId}
          type={type}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          style={{
            width: fullWidth ? '100%' : 240,
            height: 40,
            padding: `0 ${endAdornment ? 36 : 12}px 0 ${startAdornment ? 36 : 12}px`,
            fontSize: 14,
            borderRadius: 'var(--rxjs-radius-md, 6px)',
            border: `1.5px solid ${borderColor}`,
            outline: 'none',
            background: disabled ? 'var(--rxjs-gray-100, #f5f5f5)' : '#fff',
            color: 'var(--rxjs-color-text, #212121)',
            fontFamily: 'inherit',
            transition: 'border-color 0.2s',
          }}
        />
        {endAdornment && (
          <span style={{ position: 'absolute', right: 10, color: 'var(--rxjs-gray-500, #9e9e9e)', display: 'flex' }}>{endAdornment}</span>
        )}
      </div>
      {(error || helper) && (
        <span style={{ fontSize: 12, color: error ? 'var(--rxjs-red-700, #d32f2f)' : 'var(--rxjs-color-text-secondary, #757575)' }}>
          {error || helper}
        </span>
      )}
    </div>
  )
}
