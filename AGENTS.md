# AGENTS.md — Aether (TanStack Start workspace)

Demo app: "Aether" — ambient decision-intelligence overlay on a fake Palisade workspace
(chat / mail / pipeline / board). Single route `/` → `Shell` (`src/routes/index.tsx`).
All demo content is static in `src/lib/world.ts`; state is zustand + persist in
`src/lib/store.ts` (localStorage key `aether-palisade-v1`). Auth/DB are pre-wired
but currently OFF (`.grok/app-env.json`: `VITE_AUTH_ENABLED=false`, no DB).

## Commands (use exactly these)

- `npm install` first — `node_modules/` is not in this checkout, so `typecheck`/`lint`/`dev`
  fail until you install.
- `npm run dev` — dev server on `0.0.0.0:8080`. Never invoke `vite`/`npx vite` directly:
  all npm scripts route through `scripts/with-app-env.mjs`, which injects
  `VITE_AUTH_ENABLED` from `.grok/app-env.json`. Bypassing it causes dev/build auth drift
  (detect with `npm run check:auth`).
- `npm run typecheck` (`tsc --noEmit`), `npm run lint` (`eslint .`), `npm run build`
  (`vite build && npm run db:migrate`).
- `npm test` — `node --test scripts/**/*.test.mjs` plus TS tests under `src/lib/`.
  The pure-JS `scripts/*.test.mjs` suites run with no install; anything touching
  `src/`, playwright, or vite needs `npm install`.
- Windows note: `scripts/with-app-env.mjs` spawns bare `vite`, which fails on
  Windows (`spawn vite ENOENT` — needs `vite.cmd`). For local runs use
  `node node_modules/vite/bin/vite.js <dev|build|preview>` directly with
  `VITE_AUTH_ENABLED` set in the environment (same values the wrapper injects).
- Sandbox-only QA tooling (Linux `/workspace`, needs install): `startup.sh`
  (`cd /workspace`), `node scripts/browser-smoke.mjs` (outputs must be under
  `/workspace` per `browser-guard.mjs`; `--baseline` takes a prior verdict-JSON path),
  `npm run preview:restart` (`preview.mjs` resolves port owners via `/proc`, `:8081`).

## Architecture / entrypoints

- `src/router.tsx` must keep named `export function getRouter()` with
  `defaultErrorComponent: AppErrorComponent` (default export / `app/` dir rejected).
- `src/routes/__root.tsx` is the document shell: keep `<AuthProvider>`,
  `<PreviewHostBridge />` near top of `<body>`, and the `appCss`/`manifest`/font links.
- Path alias `@/*` → `src/*` (`tsconfig.json`; `resolve.tsconfigPaths` in vite config).
  `allowJs`+`checkJs` are on because `src/lib/db.ts` imports `scripts/migration-plan.mjs`.
- Styling: Tailwind v4 (`@import "tailwindcss"` in `src/styles.css`) with `@theme` tokens
  (`bg/surface/elevated/fg/muted/accent/border/...`). Keep the base `button` cursor rule.

## Do not break (verified gotchas)

- `vite.config.ts`: keep `server 0.0.0.0:8080` + `preview 127.0.0.1:8081` (both strict),
  plugin order (pglite-bootstrap, auth-popup, appEnv, grokPwa before `tanstackStart`),
  and `nitro({ preset: "vercel", serverDir: "./server" })` — removing `serverDir` silently
  unwires `?install=1` on deploys. Don't recreate this config or add a vendored preset.
- Never create `src/routes/auth/popup.tsx` — `/auth/popup` is served by the Vite
  `authPopupPlugin` middleware (`src/lib/auth/popup.server.ts`). A React page there paints
  the app inside the popup.
- Never put `og:*`/`twitter:card` in `__root.tsx` (PWA injector overwrites them); never remove
  `grokPwaPlugin()`, `server/middleware/grok-pwa.ts`, `public/__grok/`, or `scripts/grok-pwa-*`.
- Never create `.env` — only `VITE_`-prefixed vars reach the browser; deploys inject
  `DATABASE_URL` + auth creds. `XAI_API_KEY` is server-only, user-initiated, capped.
- Deps: React 19, TanStack Start/Router, Tailwind v4, Radix, zustand, zod are preinstalled.
  `three`/Phaser are not — `npm install` them if needed and keep them in `package.json`.
  `apt/yum` don't work in the sandbox; native modules needing compile need
  `GROK_ALLOW_INSTALL_SCRIPTS=1 npm install <pkg>`.

## DB / auth (both OFF for this app — opt-in only)

- `src/lib/db.ts` is server-only (`getSql()` throws in browser). Neon when `DATABASE_URL`
  is set, else embedded PGLite WASM. int8→number, date→`YYYY-MM-DD` normalized on both.
- Schema lives only in `migrations/*.sql` (non-recursive glob; `migrations/auth/` is ignored
  until copied up). Applied once via `_migrations` table, keyed by basename; `npm run build`
  runs `scripts/migrate.mjs` on deploy, PGLite self-migrates in preview. Never define tables
  inline in server functions.
- Auth ON only for accounts/sign-in/per-user/cross-device asks. Then copy auth SQL up from
  `migrations/auth/`, add `login.tsx` + `api/auth/$.ts` per `.grok/references/data-and-auth.md`
  and the `auth` skill, and guard every server fn with `authMiddleware` scoped to
  `context.userId`. In auth-off apps never import `@/lib/db` or `authMiddleware`.
- Skills live in `.grok/skills/` — read the matching `SKILL.md` before building
  (`design-ui` for UI chrome, `building-games` for canvas/3D, `controls` before WASD/flight,
  `app-data` before touching viewer Google/Microsoft/Notion data). Reference depth lives in
  `.grok/references/*.md` (`scaffold.md`, `deploy-target.md`, `browser-qa.md`,
  `hibernate-revive.md`, `data-and-auth.md`).
