# rxjs-ds

RxJS documentation design system — 14 components (`Button`, `Badge`, `Card`,
`CodeBlock`, `Alert`, `Heading`, `Chip`, `Input`, `Callout`, `NavItem`,
`Divider`, `OperatorCard`, `Spinner`, `Tabs`) with a magenta color scheme
(Material Pink 700, `#C2185B`).

Currently built on React; the goal is to migrate to framework-less
TypeScript JSX. New components should not add React dependencies.

Companion to [rxjs-vitepress-ds](https://github.com/hansschenker/rxjs-vitepress-ds),
the same 14 components as Vue 3 SFCs for a VitePress docs site.

## Development

```sh
npm install
npm run build  # tsup
```

Synced to claude.ai/design after changes:

```sh
node .ds-sync/package-build.mjs --config design-sync.config.json --node-modules ./node_modules --entry ./dist/index.es.js --out ./ds-bundle
```

## Author

Hans Schenker — [netxpert.ch](https://netxpert.ch)
