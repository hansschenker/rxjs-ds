import React from 'react'
import { Heading } from 'rxjs-ds'

export const Scale = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24 }}>
    <Heading level={1}>RxJS Documentation</Heading>
    <Heading level={2}>Operators</Heading>
    <Heading level={3}>Transformation</Heading>
    <Heading level={4}>map operator</Heading>
    <Heading level={5} muted>Since v6.0</Heading>
  </div>
)

export const Accents = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24 }}>
    <Heading level={2} accent>Observable Contract</Heading>
    <Heading level={2} gradient>Reactive Programming</Heading>
    <Heading level={3} accent>Error Handling</Heading>
    <Heading level={3} muted>Internal details</Heading>
  </div>
)
