# Project memory

## Product intent & audience

- Project: "Rolling Ball 3D" (`rolling-ball-3-d-upgrade`) — a Next.js (App Router) + Capacitor 3D ball-rolling game for Android mobile.
- Primary goal this turn: repair the build/export pipeline, not change gameplay. `npm run build` must produce a static export (`out/index.html`) compatible with Capacitor (`webDir: "out"`).
- Audience for output: developer reviewing clean, minimal PRs/commits — keep edits small and copy-pasteable.

## Brand personality & voice

- Dark-themed game shell; assistant communications should be direct, technical, and flag discrepancies clearly (e.g., missing files) rather than paper over them.

## Visual design & UX direction

- Full-viewport 3D canvas shell: `100dvh` height, `overflow: hidden`, `touch-action: none` — no scrolling or gesture interference on mobile.
- Mobile/Capacitor viewport rules: no pinch-zoom, safe-area insets supported, dark theme-color matching game background.
- Client-only mounting of the 3D game (`ssr: false` / `'use client'`) with an error boundary showing a clear "Game failed to load" screen with reason — avoid silent blank screens when exports are missing/mismatched.

## Decisions, constraints & rationale

- Repo state surprise: the on-disk export was missing not only `app/` but also `components/`, `lib/`, and `public/` entirely — only config files/lockfiles present. A clearly-labeled placeholder was created at `components/RollingBall3D.tsx` (default-exported React component) so the build succeeds; the real game component should be dropped in at that exact path later.
- `next.config.mjs` already contained all required settings (`output: 'export'`, `images: { unoptimized: true }`, `typescript: { ignoreBuildErrors: true }`) and was left untouched.
- Fixed broken `pnpm-workspace.yaml` (missing `packages` field) that was blocking dependency installs.
- Audit findings: no barrel/index files to reconcile; no server-only code (API routes, `headers()`, `cookies()`, Node `fs`) present, so nothing blocks static export. Watch for `process.env` secrets if real game code returns — static export requires server-side handling for those.
- Constraint to preserve: do not rewrite game mechanics, levels, skins, or physics unless needed to fix build/export errors.
- Verified end-to-end: clean build producing `out/index.html`.

## Open questions & assumptions

- The real game source (components/, lib/, public/) is expected to be restored into this export; assumed it will live at `components/RollingBall3D.tsx` as a default export.
- Assumed Capacitor config uses `webDir: "out"` and should remain untouched.
- Assumption: placeholder component will be replaced; should it be removed automatically or flagged once real code lands?