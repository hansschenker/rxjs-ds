import React from 'react'
import { Divider } from 'rxjs-ds'

export const Variants = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 20, padding: 24, maxWidth: 400 }}>
    <div>
      <p style={{ margin: '0 0 12px', fontSize: 14 }}>Default separator</p>
      <Divider />
    </div>
    <div>
      <p style={{ margin: '0 0 12px', fontSize: 14 }}>Accent (magenta)</p>
      <Divider accent />
    </div>
    <div>
      <p style={{ margin: '0 0 12px', fontSize: 14 }}>With label</p>
      <Divider label="Operators" />
    </div>
    <div>
      <p style={{ margin: '0 0 12px', fontSize: 14 }}>Accent with label</p>
      <Divider label="RxJS v8" accent />
    </div>
  </div>
)
