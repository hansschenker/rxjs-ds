# RxJS Design System — Sync Notes

## Setup
- Created from scratch (no prior repo) — source is `C:/Users/hanss/rxjs-ds`
- Shape: `package` (no Storybook)
- 14 components, all authored previews, all uploaded clean

## Colors
- Primary brand color: Material Pink 700 (`#C2185B`) — sourced from `rxjs-theme.scss` in ReactiveX/rxjs repo
- Accent: Material Red 700 (`#D32F2F`)
- Typography: Roboto + Roboto Mono via Google Fonts (remote `@import` in tokens.css — `[FONT_REMOTE]` is expected/non-blocking)

## Build
- `npm run build` in repo root runs tsup
- Converter: `node .ds-sync/package-build.mjs --config design-sync.config.json --node-modules ./node_modules --entry ./dist/index.es.js --out ./ds-bundle`
- Validate: `node .ds-sync/package-validate.mjs ./ds-bundle --no-render-check`

## Known issues / non-blocking
- `[FONT_REMOTE]`: Roboto fonts are served via Google Fonts CDN at runtime — expected, no action needed
- `[RENDER_SKIPPED]`: render check was skipped (no playwright installed). Install playwright + chromium for visual verification on re-sync.
- esbuild requires `npm approve-scripts esbuild` on first install in this environment (npm corepack strict mode)

## Re-sync risks
- Google Fonts import (`@import url(...)` in `tokens.css`) depends on CDN availability — if offline testing is needed, download and bundle fonts locally via `cfg.extraFonts`
- Previews in `.design-sync/previews/` are authored — check against the shipped `.d.ts` API when updating component props
- The `tabItem` interface in `Tabs.tsx` exports as `TabItem` — verify it's still exported if the Tabs API changes
