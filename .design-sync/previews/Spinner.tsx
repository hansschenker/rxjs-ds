import React from 'react'
import { Spinner } from 'rxjs-ds'

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 20, padding: 24, alignItems: 'center' }}>
    <Spinner size="sm" />
    <Spinner size="md" />
    <Spinner size="lg" />
    <Spinner size="xl" />
  </div>
)

export const OnDark = () => (
  <div style={{ display: 'flex', gap: 20, padding: 24, alignItems: 'center', background: '#c2185b', borderRadius: 8 }}>
    <Spinner size="sm" color="white" />
    <Spinner size="md" color="white" />
    <Spinner size="lg" color="white" />
  </div>
)
