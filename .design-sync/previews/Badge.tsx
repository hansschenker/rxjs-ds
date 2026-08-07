import React from 'react'
import { Badge } from 'rxjs-ds'

export const Variants = () => (
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', padding: 24 }}>
    <Badge variant="primary">Observable</Badge>
    <Badge variant="success">Stable</Badge>
    <Badge variant="warning">Deprecated</Badge>
    <Badge variant="danger">Breaking</Badge>
    <Badge variant="info">v8.0</Badge>
    <Badge variant="default">Operator</Badge>
  </div>
)

export const DotsAndSizes = () => (
  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', padding: 24 }}>
    <Badge variant="primary" dot />
    <Badge variant="success" dot />
    <Badge variant="danger" dot />
    <Badge variant="primary" pill>RxJS</Badge>
    <Badge variant="success" size="sm">New</Badge>
    <Badge variant="danger" size="sm">Beta</Badge>
  </div>
)
