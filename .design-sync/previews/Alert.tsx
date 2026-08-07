import React from 'react'
import { Alert } from 'rxjs-ds'

export const Types = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 24, maxWidth: 480 }}>
    <Alert type="primary" title="RxJS 8 Released">
      Version 8 brings improved TypeScript types and smaller bundle size.
    </Alert>
    <Alert type="info" title="Note">
      Observables are lazy — they only execute when subscribed.
    </Alert>
    <Alert type="success" title="Migration complete">
      Your code has been updated to use the new pipeable operators.
    </Alert>
    <Alert type="warning" title="Deprecated">
      <code>combineLatest</code> array syntax is deprecated. Use object syntax instead.
    </Alert>
    <Alert type="error" title="Breaking change">
      The <code>flatMap</code> operator has been removed. Use <code>mergeMap</code>.
    </Alert>
  </div>
)

export const Dismissible = () => (
  <div style={{ padding: 24, maxWidth: 440 }}>
    <Alert type="primary" title="Welcome to RxJS" dismissible>
      Reactive Extensions for JavaScript — compose asynchronous and event-based programs.
    </Alert>
  </div>
)
