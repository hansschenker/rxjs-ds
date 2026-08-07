import React from 'react'
import { Button } from 'rxjs-ds'

export const Primary = () => (
  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', padding: 24 }}>
    <Button variant="primary">Get Started</Button>
    <Button variant="primary" size="sm">Small</Button>
    <Button variant="primary" size="lg">Large</Button>
    <Button variant="primary" loading>Loading</Button>
    <Button variant="primary" disabled>Disabled</Button>
  </div>
)

export const Variants = () => (
  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', padding: 24 }}>
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="danger">Danger</Button>
  </div>
)

export const FullWidth = () => (
  <div style={{ padding: 24, maxWidth: 320 }}>
    <Button variant="primary" fullWidth>Subscribe to RxJS Updates</Button>
    <div style={{ height: 10 }} />
    <Button variant="outline" fullWidth>View Documentation</Button>
  </div>
)
