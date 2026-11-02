/** @jsxImportSource ../jsx */
import {
  mountPairedViewer,
  toFrameSet,
  type PairedViewerHandle,
  type TraceInput,
} from 'rxjs-trace-viewer'

export interface TracePairProps {
  /** The spec counterexample, as an object or a URL. */
  model: TraceInput | string
  /** The recorded run of the same scenario, as an object or a URL. */
  runtime: TraceInput | string
  title?: string
  note?: string
  modelTitle?: string
  runtimeTitle?: string
  /** The model's result lane, when it is not `out`. */
  modelLane?: string
  /** The runtime's result lane, when it is not `sink`. */
  runtimeLane?: string
  steps?: boolean
  interval?: number
  className?: string
}

const resolve = async (input: TraceInput | string): Promise<TraceInput> => {
  if (typeof input !== 'string') return input
  const response = await fetch(input)
  if (!response.ok) throw new Error(`${input}: HTTP ${response.status}`)
  return (await response.json()) as TraceInput
}

/** A spec counterexample beside a recorded run of the same scenario, one player for both. */
export function TracePair({ model, runtime, className, ...options }: TracePairProps): HTMLElement {
  const root = (
    <div class={['rxjs-trace-pair', className].filter(Boolean).join(' ')} />
  ) as HTMLElement
  Promise.all([resolve(model), resolve(runtime)])
    .then(([m, r]): PairedViewerHandle => mountPairedViewer(root, toFrameSet(m), toFrameSet(r), options))
    .catch((error: unknown) => {
      root.textContent = error instanceof Error ? error.message : String(error)
    })
  return root
}
