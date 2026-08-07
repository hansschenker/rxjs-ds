import React from 'react'
import { CodeBlock } from 'rxjs-ds'

export const TypeScript = () => (
  <div style={{ padding: 24, maxWidth: 560 }}>
    <CodeBlock language="typescript" filename="observable-example.ts">
{`import { Observable } from 'rxjs';

const observable = new Observable(subscriber => {
  subscriber.next(1);
  subscriber.next(2);
  subscriber.next(3);
  setTimeout(() => {
    subscriber.next(4);
    subscriber.complete();
  }, 1000);
});

observable.subscribe({
  next(x) { console.log('got value', x); },
  complete() { console.log('done'); },
});`}
    </CodeBlock>
  </div>
)

export const WithLineNumbers = () => (
  <div style={{ padding: 24, maxWidth: 480 }}>
    <CodeBlock language="typescript" lineNumbers filename="pipe-operators.ts">
{`import { of } from 'rxjs';
import { map, filter } from 'rxjs/operators';

of(1, 2, 3, 4, 5).pipe(
  filter(n => n % 2 === 0),
  map(n => n * n)
).subscribe(console.log);
// Output: 4, 16`}
    </CodeBlock>
  </div>
)
