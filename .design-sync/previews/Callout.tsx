import React from 'react'
import { Callout } from 'rxjs-ds'

export const Types = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 24, maxWidth: 480 }}>
    <Callout type="note">
      Observables are cold by default — each subscription creates a new execution.
    </Callout>
    <Callout type="tip" title="Performance tip">
      Use <code>shareReplay(1)</code> to multicast an Observable to multiple subscribers.
    </Callout>
    <Callout type="important" title="Migration required">
      Importing from <code>rxjs/operators</code> is deprecated. Import directly from <code>rxjs</code>.
    </Callout>
    <Callout type="warning" title="Memory leak risk">
      Always unsubscribe from Observables in component cleanup to avoid memory leaks.
    </Callout>
    <Callout type="caution" title="Breaking in v8">
      The <code>toPromise()</code> method has been removed. Use <code>lastValueFrom()</code> instead.
    </Callout>
  </div>
)
