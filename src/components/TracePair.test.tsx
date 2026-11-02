/** @jsxImportSource ../jsx */
import { describe, expect, it } from 'vitest'
import type { ExecutionTrace, TraceFile } from 'rxjs-trace-viewer'
import { TracePair } from './TracePair'

const model: TraceFile = {
  cfg: 'Take.cfg',
  module: 'Take',
  status: 'invariant-violation',
  violation: { name: 'Demo', loopStart: null },
  steps: [
    { index: 0, action: 'Init', state: { out: [], outDone: 'active' } },
    { index: 1, action: 'SourceNext', state: { out: ['a'], outDone: 'active' } },
    { index: 2, action: 'SourceNext', state: { out: ['a', 'b'], outDone: 'complete' } },
  ],
}
const runtime: ExecutionTrace = {
  schemaVersion: 1,
  sessionId: 'take',
  events: [
    { sequence: 1, at: 0, observableId: 'o', label: 'sink', subscriptionId: 's', kind: 'subscribe' },
    { sequence: 2, at: 1, observableId: 'o', label: 'sink', subscriptionId: 's', kind: 'next', value: 'a' },
    { sequence: 3, at: 2, observableId: 'o', label: 'sink', subscriptionId: 's', kind: 'next', value: 'b' },
    { sequence: 4, at: 2, observableId: 'o', label: 'sink', subscriptionId: 's', kind: 'complete' },
  ],
}
const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0))

describe('TracePair', () => {
  it('mounts two stages driven by one player', async () => {
    const el = TracePair({ model, runtime, title: 'take(2)' })
    document.body.append(el)
    await flush()
    expect(el.querySelectorAll('svg.rtv-stage')).toHaveLength(2)
    expect(el.querySelector('.rtv-title')?.textContent).toBe('take(2)')
    const next = el.querySelector<HTMLButtonElement>('.rtv-next')
    next?.click()
    next?.click()
    expect(el.querySelector('.rtv-counter')?.textContent).toBe('frame 2 of 4')
    const frames = el.querySelectorAll('svg.rtv-stage g.frame')
    expect(frames[0].getAttribute('id')).toBe('frame-1')
    expect(frames[1].getAttribute('id')).toBe('frame-2')
  })
})
