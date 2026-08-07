import React from 'react'
import { Card } from 'rxjs-ds'

export const Default = () => (
  <div style={{ padding: 24, maxWidth: 360 }}>
    <Card
      header="Observable"
      footer="RxJS Core Concept"
    >
      <p style={{ margin: 0, fontSize: 14, lineHeight: '22px', color: '#424242' }}>
        An Observable is a lazy Push collection of multiple values over time.
        Subscribe to start receiving events.
      </p>
    </Card>
  </div>
)

export const Elevations = () => (
  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', padding: 24, alignItems: 'flex-start' }}>
    <Card elevation="outlined" padding="md">
      <strong style={{ fontSize: 13 }}>Outlined</strong>
      <p style={{ margin: '4px 0 0', fontSize: 13, color: '#757575' }}>Default card style</p>
    </Card>
    <Card elevation="raised" padding="md">
      <strong style={{ fontSize: 13 }}>Raised</strong>
      <p style={{ margin: '4px 0 0', fontSize: 13, color: '#757575' }}>Elevated with shadow</p>
    </Card>
    <Card elevation="flat" padding="md">
      <strong style={{ fontSize: 13 }}>Flat</strong>
      <p style={{ margin: '4px 0 0', fontSize: 13, color: '#757575' }}>Subtle background</p>
    </Card>
    <Card elevation="outlined" accent padding="md">
      <strong style={{ fontSize: 13 }}>Accented</strong>
      <p style={{ margin: '4px 0 0', fontSize: 13, color: '#757575' }}>Left magenta border</p>
    </Card>
  </div>
)
