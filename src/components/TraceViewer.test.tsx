/** @jsxImportSource ../jsx */
import { describe, expect, it } from 'vitest'
import type { TraceFile } from 'rxjs-trace-viewer'
import { TraceViewer } from './TraceViewer'

/** A trace shaped like Take.tla: take(2) receives a, b and completes. */
const take: TraceFile = {
  cfg: 'Take.cfg',
  module: 'Take',
  status: 'invariant-violation',
  violation: { name: 'Demo', loopStart: null },
  note: 'take(2)',
  steps: [
    { index: 0, action: 'Init', state: { in: [], inDone: 'active', out: [], outDone: 'active', subscribed: true } },
    { index: 1, action: 'SourceNext', state: { in: ['a'], inDone: 'active', out: ['a'], outDone: 'active', subscribed: true } },
    { index: 2, action: 'SourceNext', state: { in: ['a', 'b'], inDone: 'active', out: ['a', 'b'], outDone: 'complete', subscribed: false } },
  ],
}

const q = (root: ParentNode, selector: string): HTMLElement => {
  const el = root.querySelector<HTMLElement>(selector)
  if (el === null) throw new Error(`missing ${selector}`)
  return el
}

describe('TraceViewer', () => {
  it('is a DOM element with the viewer mounted, named after the trace', () => {
    const el = TraceViewer({ trace: take })
    expect(el).toBeInstanceOf(HTMLElement)
    expect(el.className).toBe('rxjs-trace-viewer')
    expect(q(el, '.rtv-title').textContent).toBe('Take')
    expect(q(el, '.rtv-note').textContent).toBe('take(2)')
    expect(el.querySelectorAll('.rtv-steps button')).toHaveLength(3)
    expect(el.querySelectorAll('svg g.frame')).toHaveLength(1)
  })

  it('steps one frame at a time and takes overrides', () => {
    const el = TraceViewer({ trace: take, title: 'take(2)', steps: false, className: 'demo' })
    document.body.append(el)
    expect(el.className).toBe('rxjs-trace-viewer demo')
    expect(q(el, '.rtv-title').textContent).toBe('take(2)')
    expect(el.querySelector('.rtv-steps')).toBeNull()
    q(el, '.rtv-next').click()
    expect(q(el, '.rtv-counter').textContent).toBe('frame 1 of 2')
    expect(q(el, '.rtv-action').textContent).toBe('SourceNext')
    expect(q(el, 'svg g.frame').getAttribute('id')).toBe('frame-1')
  })

  it('renders JSX to real DOM through the local runtime', () => {
    const el = (
      <section class="x" data-k="v">
        <span>{'a'}</span>
        {[1, 2].map((n) => <b>{n}</b>)}
        {false}
      </section>
    ) as HTMLElement
    expect(el.outerHTML).toBe('<section class="x" data-k="v"><span>a</span><b>1</b><b>2</b></section>')
  })
})
