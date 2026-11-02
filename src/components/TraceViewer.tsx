/** @jsxImportSource ../jsx */
import {
  mountTraceViewer,
  toFrameSet,
  traceText,
  type TraceInput,
  type TraceViewerHandle,
} from 'rxjs-trace-viewer'

export type { TraceInput } from 'rxjs-trace-viewer'

export interface TraceViewerProps {
  /** A tla-ts trace file, a recorded run, or a frame set. */
  trace?: TraceInput
  /** URL of a trace to fetch, when `trace` is not given. */
  src?: string
  /** Shown above the stage; defaults to the trace's own name. */
  title?: string
  subtitle?: string
  note?: string
  /** Show the clickable step list next to the stage. */
  steps?: boolean
  /** Milliseconds between frames while playing. */
  interval?: number
  /** Additional class on the root element. */
  className?: string
}

/**
 * Steps through a trace one frame per state: a tla-ts counterexample of an
 * operator spec, or a run recorded with rxjs-execution-debugger. Framework-
 * less: returns the DOM element, with the viewer mounted inside it.
 */
export function TraceViewer({
  trace,
  src,
  title,
  subtitle,
  note,
  steps = true,
  interval = 700,
  className,
}: TraceViewerProps): HTMLElement {
  const root = (
    <div class={['rxjs-trace-viewer', className].filter(Boolean).join(' ')} />
  ) as HTMLElement

  const mount = (input: TraceInput): TraceViewerHandle =>
    mountTraceViewer(root, toFrameSet(input), {
      ...traceText(input, { title, subtitle, note }),
      steps,
      interval,
    })

  if (trace !== undefined) {
    mount(trace)
  } else if (src !== undefined) {
    fetch(src)
      .then((response) => {
        if (!response.ok) throw new Error(`${src}: HTTP ${response.status}`)
        return response.json() as Promise<TraceInput>
      })
      .then(mount)
      .catch((error: unknown) => {
        root.textContent = error instanceof Error ? error.message : String(error)
      })
  }

  return root
}
