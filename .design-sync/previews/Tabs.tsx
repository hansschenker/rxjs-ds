import React from 'react'
import { Tabs } from 'rxjs-ds'

const docTabs = [
  { key: 'overview', label: 'Overview' },
  { key: 'api', label: 'API', badge: 12 },
  { key: 'examples', label: 'Examples' },
  { key: 'changelog', label: 'Changelog', badge: 'New' },
]

export const Underline = () => (
  <div style={{ padding: 24 }}>
    <Tabs tabs={docTabs} variant="underline" />
  </div>
)

export const Pills = () => (
  <div style={{ padding: 24 }}>
    <Tabs tabs={docTabs} variant="pills" />
  </div>
)

export const Contained = () => (
  <div style={{ padding: 24 }}>
    <Tabs tabs={docTabs} variant="contained" />
  </div>
)
