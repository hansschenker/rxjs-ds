import React from 'react'
import { Chip } from 'rxjs-ds'

export const Tonal = () => (
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: 24, alignItems: 'center' }}>
    <Chip color="primary">Transformation</Chip>
    <Chip color="default">Filtering</Chip>
    <Chip color="success">Stable</Chip>
    <Chip color="warning">Deprecated</Chip>
    <Chip color="danger">Breaking</Chip>
  </div>
)

export const Variants = () => (
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: 24, alignItems: 'center' }}>
    <Chip variant="filled" color="primary">v8 Operator</Chip>
    <Chip variant="outlined" color="primary">Observable</Chip>
    <Chip variant="tonal" color="primary">Subject</Chip>
    <Chip variant="filled" color="default">Scheduler</Chip>
    <Chip variant="outlined" color="success">Tested</Chip>
  </div>
)

export const Removable = () => (
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: 24, alignItems: 'center' }}>
    <Chip color="primary" removable>map</Chip>
    <Chip color="primary" removable>filter</Chip>
    <Chip color="primary" removable>switchMap</Chip>
    <Chip color="default" removable>mergeMap</Chip>
  </div>
)
