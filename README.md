<p align="center">
  <img src="public/logo.svg" width="160" alt="Aether logo — a quiet orb that appears only when it should" />
</p>

<h1 align="center">Aether</h1>

<p align="center"><em>Ambient decision intelligence. It appears only when it should.</em></p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TanStack_Start-1.x-ff4154?logo=react&logoColor=white" alt="TanStack Start" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind v4" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript strict" />
</p>

---

**Aether** is a calm overlay that sits across a fictional company workspace — **Palisade** — and
surfaces the few things that are actually worth interrupting you: a deal about to slip, a
staffing call that matters more than any email, a competitor move with a closing window.

No feeds. No noise. Just signals, evidence, and one concrete next move.

## ✨ What it does

|                                   |                                                                                             |
| --------------------------------- | ------------------------------------------------------------------------------------------- |
| 🏢 **A living workspace**         | Chat, Mail, Pipeline and Board — four tools, one coherent fake company, all cross-linked    |
| 🔮 **Signals, not notifications** | Insights ranked by confidence, filtered by your sensitivity (Quiet / Balanced / Alert)      |
| 🧾 **Every claim has receipts**   | Each insight cites the exact message, mail, deal or ticket it came from                     |
| 🔀 **Scenario paths**             | Compare futures side-by-side — close probability, expected value, tradeoffs, the move       |
| 🧪 **What-if modeling**           | Tune executive involvement, delay and staffing — deterministic local model, instant results |
| ⌨️ **Command palette**            | `Ctrl/⌘ K` — jump to tools, open signals, tune sensitivity, reset the demo                  |
| 😴 **Real snooze**                | 1 hour / tomorrow / next week — insights return when the time is up                         |
| ✍️ **Drafts in context**          | Acting on a signal drops a ready-to-send draft into the right channel                       |
| 🤖 **Optional AI modeling**       | Ask "what if…?" and Grok models a custom path (needs `XAI_API_KEY`, degrades gracefully)    |
| 🔒 **Privacy-first**              | Local-first demo state, a privacy panel, zero tracking                                      |

## 📖 The story you'll walk into

> **Northstar Health — $2.4M, closing Oct 15.** Your champion Maya leaves Friday for 12 weeks.
> Legal is holding the DPA. The SAML integration slipped 8 days. The audit export built for
> Monday's review is already broken. And a competitor just announced a feature you've shipped
> since March — while nobody told your customers.
>
> Four tools each hold one piece of the puzzle. **Aether sees all four.**

## 🖼️ Tour

<p align="center">
  <img src="screenshots/intro.png" width="45%" alt="Aether intro" />
  <img src="screenshots/workspace.png" width="45%" alt="Palisade workspace" />
</p>
<p align="center">
  <img src="screenshots/insight.png" width="45%" alt="Insight with evidence" />
  <img src="screenshots/draft.png" width="45%" alt="Draft placed in context" />
</p>
<p align="center">
  <img src="screenshots/mail.png" width="30%" alt="Mail view" />
  <img src="screenshots/pipeline.png" width="30%" alt="Pipeline view" />
  <img src="screenshots/board.png" width="30%" alt="Board view" />
</p>

## 🚀 Quickstart

```bash
npm install
npm run dev        # → http://localhost:8080
```

| Command             | What it does                                                                |
| ------------------- | --------------------------------------------------------------------------- |
| `npm run dev`       | Dev server on `0.0.0.0:8080` (always via npm — never raw `vite`)            |
| `npm run typecheck` | `tsc --noEmit`                                                              |
| `npm run lint`      | ESLint                                                                      |
| `npm run build`     | Production build + DB migrate                                               |
| `npm test`          | Unit tests (`scripts/` + `src/lib/` — ranking, transitions, what-if, reset) |

> The demo runs entirely on static data + `localStorage` (`aether-palisade-v1`) — no database,
> no account needed. Auth and Postgres (Neon / PGLite) are pre-wired and opt-in only.

### Optional AI modeling

The "Model another path" panel works fully offline via a deterministic local engine
(`src/lib/what-if.ts`). For AI-refined paths, set the server-only key:

```bash
XAI_API_KEY=your-key-here
```

Without it the app degrades gracefully — variables still model locally, no walls, no broken states.

## 🧱 Stack & structure

- **React 19 · TanStack Start/Router · Tailwind CSS v4 · Radix · zustand · zod**
- `src/routes/index.tsx` → `Shell` — the single route
- `src/lib/world.ts` — the whole Palisade universe (people, deals, insights)
- `src/lib/store.ts` — persisted app state (sensitivity, dismissed/snoozed/acted, drafts)
- `src/lib/ask-aether.ts` — optional Grok-powered "what-if" path modeling (server fn)
- `src/components/workspace/` — chat · mail · crm · board · shell
- `src/components/aether/` — nudge · insight panel · scenarios · privacy · intro

See [AGENTS.md](AGENTS.md) for contributor notes and gotchas.

---

<p align="center"><sub>Built as an ambient-intelligence demo. Palisade, Northstar, and every email in it are fiction. 🤫</sub></p>
