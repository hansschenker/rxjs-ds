import React from 'react'
import { OperatorCard } from 'rxjs-ds'

export const MapOperator = () => (
  <div style={{ padding: 24, maxWidth: 420 }}>
    <OperatorCard
      name="map"
      category="Transformation"
      description="Applies a given project function to each value emitted by the source Observable and emits the resulting values."
      example={`of(1, 2, 3).pipe(\n  map(n => n * 2)\n).subscribe(console.log);\n// 2, 4, 6`}
      href="https://rxjs.dev/api/operators/map"
    />
  </div>
)

export const OperatorGrid = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, padding: 24 }}>
    <OperatorCard
      name="filter"
      category="Filtering"
      description="Emits only those items that pass a provided predicate function."
      example={`filter(n => n % 2 === 0)`}
    />
    <OperatorCard
      name="switchMap"
      category="Transformation"
      description="Projects each source value to an Observable, subscribing to only the most recently projected."
      example={`switchMap(id => fetchUser(id))`}
    />
    <OperatorCard
      name="combineLatest"
      category="Combination"
      description="Combines multiple Observables to create an Observable whose values are arrays."
      example={`combineLatest([a$, b$])`}
    />
    <OperatorCard
      name="debounceTime"
      category="Filtering"
      description="Emits a value after a specified time span with no other source emissions."
      example={`debounceTime(300)`}
      deprecated={false}
    />
  </div>
)
