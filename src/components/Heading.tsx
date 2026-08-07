import React from 'react'

export interface HeadingProps {
  /** Heading level */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  /** Visual size override */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
  /** Colored accent on the left side */
  accent?: boolean
  /** Muted secondary color */
  muted?: boolean
  /** Gradient text using primary colors */
  gradient?: boolean
  /** Content */
  children?: React.ReactNode
  /** ID for anchor links */
  id?: string
  /** Additional class */
  className?: string
}

const levelToSize: Record<number, string> = {
  1: '4xl', 2: '3xl', 3: '2xl', 4: 'xl', 5: 'lg', 6: 'md',
}
const sizeMap: Record<string, { fontSize: string; lineHeight: string; fontWeight: number }> = {
  xs:  { fontSize: '12px', lineHeight: '18px', fontWeight: 500 },
  sm:  { fontSize: '14px', lineHeight: '20px', fontWeight: 500 },
  md:  { fontSize: '16px', lineHeight: '24px', fontWeight: 600 },
  lg:  { fontSize: '18px', lineHeight: '28px', fontWeight: 600 },
  xl:  { fontSize: '20px', lineHeight: '30px', fontWeight: 600 },
  '2xl': { fontSize: '24px', lineHeight: '34px', fontWeight: 700 },
  '3xl': { fontSize: '30px', lineHeight: '40px', fontWeight: 700 },
  '4xl': { fontSize: '36px', lineHeight: '48px', fontWeight: 700 },
}

/** Semantic heading with optional accent and gradient variants. */
export function Heading({
  level = 2,
  size,
  accent = false,
  muted = false,
  gradient = false,
  children,
  id,
  className,
}: HeadingProps) {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  const resolvedSize = size ?? levelToSize[level]
  const { fontSize, lineHeight, fontWeight } = sizeMap[resolvedSize]

  let color: string = 'var(--rxjs-color-text, #212121)'
  if (muted) color = 'var(--rxjs-color-text-secondary, #757575)'

  const style: React.CSSProperties = {
    fontFamily: 'var(--rxjs-font-sans, Roboto, sans-serif)',
    fontSize,
    lineHeight,
    fontWeight,
    margin: 0,
    color,
    ...(accent ? {
      paddingLeft: 16,
      borderLeft: '4px solid var(--rxjs-color-primary, #c2185b)',
    } : {}),
    ...(gradient ? {
      background: 'linear-gradient(135deg, var(--rxjs-pink-700, #c2185b), var(--rxjs-pink-400, #ec407a))',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    } : {}),
  }

  return <Tag style={style} id={id} className={className}>{children}</Tag>
}
