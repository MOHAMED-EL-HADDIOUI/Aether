# AETHER — FULL IMPLEMENTATION & COMPLETION MASTER PROMPT

You are continuing an existing project called **Aether**.

Your task is NOT to redesign the project from scratch.

Your task is to:

> **Inspect the existing repository, understand what is already implemented, identify every incomplete, weak, inconsistent, placeholder, broken, or missing part, and implement the project all the way to a polished, cohesive, production-quality interactive demo.**

The final result must feel like a real next-generation **ambient decision-intelligence product**, not a collection of UI screens.

---

# 1. PRODUCT CONTEXT

## Product

**Aether** is an ambient decision-intelligence layer living inside a fictional B2B workspace called **Palisade**.

Aether does not behave like a conventional chatbot, notification center, dashboard, or feed.

Instead:

- it observes signals across the workspace
- detects high-signal business situations
- explains why something matters
- shows supporting evidence
- presents scenario paths
- lets the user explore "what-if" outcomes
- proposes a concrete action
- allows the user to execute that action in one click

The central narrative is:

> A **$2.4M Northstar Health deal is at risk**, and four different workplace tools contain pieces of the signal. Aether connects those pieces.

The user should progressively understand that the risk is not caused by one isolated event but by a combination of weak signals distributed across:

1. Chat
2. Email
3. CRM
4. Board / internal work tracking

Aether is the intelligence layer that sees the complete picture.

---

# 2. IMPORTANT PRODUCT RULE

This is a **fictional static product/design demo**.

Do NOT turn it into a real SaaS backend.

All business content should remain fictional and deterministic.

The application should work completely without:

- authentication
- database
- external APIs
- network calls
- AI API keys

Optional AI functionality may exist, but the application must remain fully usable when the AI provider is unavailable.

---

# 3. EXISTING STACK — DO NOT REPLACE IT

Preserve the existing architecture and technology choices unless there is a strong technical reason to change something.

## Framework

- TanStack Start
- TanStack Router
- React 19
- SSR where already configured

## Styling

- Tailwind CSS v4
- `@import "tailwindcss"`
- `@theme`
- `tw-animate-css`

## UI

- Radix primitives
- shadcn-style `ui/` components
- Lucide icons

## Fonts

- IBM Plex Sans
- IBM Plex Mono
- Instrument Serif

## State

- Zustand
- persist middleware
- localStorage key:

`aether-palisade-v1`

## Forms

- react-hook-form
- zod

## Optional AI

- xAI Grok
- grok-4.5
- server-side `XAI_API_KEY`
- existing `src/lib/ask-aether.ts`

## Optional Auth

- Better Auth
- already pre-wired
- OFF by default

## Optional DB

- Neon Postgres
- PGLite WASM fallback
- Kysely
- `migrations/*.sql`
- OFF by default

## Tooling

- Vite 8
- TypeScript strict
- ESLint
- Prettier
- Playwright
- Vercel/Nitro deployment

---

# 4. EXISTING ARCHITECTURE

Respect the current architecture.

Expected key areas:

```text
src/
├── routes/
│   ├── __root.tsx
│   └── index.tsx
│
├── lib/
│   ├── world.ts
│   ├── store.ts
│   └── ask-aether.ts
│
├── components/
│   ├── workspace/
│   │   ├── chat/
│   │   ├── mail/
│   │   ├── crm/
│   │   ├── board/
│   │   └── shell/
│   │
│   └── aether/
│       ├── nudge-orb
│       ├── insight-panel
│       ├── scenario-comparison
│       ├── custom-what-if
│       ├── privacy-panel
│       └── intro
│
└── components/ui/
```

There may be additional files. Do not assume the structure is exactly this.

---

# 5. FIRST TASK — REPOSITORY AUDIT

Before changing anything:

1. inspect the full repository
2. inspect `package.json`
3. inspect the route structure
4. inspect existing components
5. inspect Zustand state
6. inspect `world.ts`
7. inspect tests
8. inspect styling/theme configuration
9. inspect README
10. inspect AGENTS.md
11. inspect Vite/TanStack/Vercel configuration
12. inspect existing screenshots if available
13. run existing tests
14. run the application
15. inspect actual browser behavior

Do NOT rely only on the project overview.

The repository itself is the source of truth.

Create an internal completion checklist covering:

```text
implemented
partially implemented
broken
placeholder
missing
inconsistent
unpolished
```

Then systematically close every gap.

Do not stop after fixing obvious bugs.

---

# 6. DEFINITION OF DONE

Aether is considered complete only when:

- the entire main experience is coherent
- every major interaction works
- no important UI is fake/non-functional
- no dead buttons remain
- no obvious placeholder content remains
- state persists correctly
- reset functionality works
- all scenarios can be explored
- evidence can be inspected
- actions generate the correct resulting state
- chat/mail/CRM/board views reflect the same fictional world
- responsive layouts work
- keyboard navigation works
- dialogs and popovers behave correctly
- animations are polished
- no console errors exist
- no hydration errors exist
- no TypeScript errors exist
- lint passes
- formatting passes
- tests pass
- production build passes
- preview/build output works
- README accurately documents the project
- the application still works with no XAI key

---

# 7. CORE UX PRINCIPLE

Aether must feel like:

> **"The system quietly understood what is happening and brought the important thing to me at exactly the right moment."**

Do not make it feel like:

- a generic AI assistant
- a chatbot wrapper
- a BI dashboard
- a notification inbox
- a standard CRM
- a generic admin panel

The experience should be:

**calm → contextual → investigative → actionable**

---

# 8. VISUAL DIRECTION

Maintain and improve the existing visual language.

The product should feel:

- premium
- intelligent
- calm
- editorial
- cinematic
- modern
- sophisticated
- slightly futuristic
- restrained
- enterprise-ready

Avoid:

- excessive gradients
- "AI slop" neon aesthetics
- generic SaaS cards everywhere
- oversized glowing blobs
- unnecessary glassmorphism
- excessive rounded cards
- dashboard clutter
- emoji-heavy UI
- fake futuristic decorations

The visual language should communicate **signal over noise**.

---

# 9. TYPOGRAPHY

Use the existing typography system intentionally.

### IBM Plex Sans

Use for:

- application UI
- labels
- navigation
- body text
- controls
- business information

### IBM Plex Mono

Use for:

- metadata
- timestamps
- confidence values
- source IDs
- technical information
- evidence references

### Instrument Serif

Use sparingly for:

- narrative moments
- high-level insight headlines
- emphasis
- editorial callouts

Do not overuse serif typography.

---

# 10. GLOBAL SHELL

The application should have a sophisticated workspace shell.

The shell should communicate:

```text
PALISADE
────────────────────────────────────
Workspace navigation

Chat
Mail
Pipeline
Board

────────────────────────────────────
AETHER
Ambient intelligence
```

Aether should not look like a separate unrelated application.

It should feel embedded into Palisade.

---

# 11. WORKSPACE NAVIGATION

The following workspace surfaces must feel like separate tools but share the same underlying world:

## Chat

Users should be able to inspect:

- channels
- messages
- participants
- timestamps
- context
- unread indicators
- relevant conversation threads

Important Northstar-related conversations must be discoverable.

---

## Mail

Users should be able to inspect:

- inbox
- message list
- sender
- subject
- timestamp
- message body
- thread context

The Northstar communications should contain one of the major risk signals.

---

## CRM / Pipeline

Users should be able to inspect:

- deals
- stages
- account
- value
- owner
- close date
- probability
- activity
- health/risk information

The Northstar Health deal must be visually prominent enough to become relevant to the narrative.

---

## Board

Users should be able to inspect:

- issues/tasks
- statuses
- priority
- owners
- due dates
- comments or activity

One or more Northstar-related board issues should provide another piece of the signal.

---

# 12. WORLD MODEL

`src/lib/world.ts` is the single source of truth for the fictional universe.

Ensure it contains coherent structured data for:

- people
- teams
- channels
- chat messages
- email threads
- deals
- board issues
- insights
- scenarios
- evidence
- actions

Do not duplicate important business facts independently inside components.

Components should consume the world model.

---

# 13. DATA CONSISTENCY

The same fictional entities must remain consistent everywhere.

For example:

Northstar Health should have the same:

- account name
- deal value
- people
- owner
- timelines
- risk signals

across:

```text
Chat
Mail
CRM
Board
Aether
```

Do not accidentally create two incompatible versions of the Northstar deal.

---

# 14. AETHER NUDGE ORB

The Aether orb is the ambient entry point.

It should feel:

- subtle
- alive
- intelligent
- intentional

It should NOT behave like a generic chatbot bubble.

Potential states:

```text
idle
aware
new insight
expanded
processing
action available
dismissed
```

Interactions:

- hover
- focus
- click
- keyboard activation
- unread/new-signal state
- opening the current insight
- opening Aether
- dismissing the current signal

Animations should be subtle.

Prefer:

- opacity
- scale
- blur
- slow pulse
- orbital motion
- tiny signal particles

Avoid distracting continuous animation.

---

# 15. INTRO EXPERIENCE

Complete the Aether introduction / onboarding surface.

The intro should explain the product through the story rather than through generic marketing language.

Possible conceptual sequence:

```text
Aether is already watching.

Not everything deserves your attention.

It noticed something.

Northstar Health.
$2.4M.
A few signals don't line up.
```

The user should understand:

- what Aether is
- what the workspace is
- why the current signal matters
- that Aether is observing connected context

Provide a clear entry action.

---

# 16. INSIGHT ENGINE

Aether currently has five insights.

Do NOT simply display them as static cards.

Each insight must have:

- title
- category
- summary
- confidence
- severity/importance
- why it matters
- evidence
- source references
- scenario paths
- recommended action
- associated workspace entities

Example structure:

```ts
type Insight = {
  id: string
  title: string
  summary: string
  confidence: number
  category: string

  evidence: Evidence[]

  scenarios: Scenario[]

  recommendedAction?: Action

  relatedEntities: RelatedEntity[]

  sourceCount: number
}
```

Adapt to the existing type system rather than blindly replacing it.

---

# 17. INSIGHT RANKING

The current concept is:

> insights are ranked by confidence against the user's sensitivity threshold.

Make this behavior explicit and deterministic.

Sensitivity modes:

```text
Quiet
Balanced
Alert
```

Expected semantics:

### Quiet

Only highest-signal insights appear.

### Balanced

Normal relevance threshold.

### Alert

More weak signals become visible.

The ranking should consider at minimum:

- confidence
- importance
- sensitivity
- whether already dismissed
- whether snoozed
- whether acted upon

Avoid arbitrary random ordering.

---

# 18. INSIGHT PANEL

The insight panel is one of the most important surfaces.

It should support:

### Header

- insight title
- category
- confidence
- close
- snooze
- dismiss

### Narrative summary

Explain in human language:

```text
What Aether noticed
Why it matters
What changed
```

### Evidence

Display the supporting signals.

Each evidence item should show:

- source
- timestamp
- relevant person/entity
- excerpt
- relationship to the insight

Example:

```text
CHAT
2h ago
Maya Chen

"Northstar asked whether the rollout could move..."

→ indicates procurement timing pressure
```

---

# 19. EVIDENCE EXPLORATION

Evidence must be interactive.

Clicking evidence should navigate/open the corresponding workspace context.

Examples:

```text
chat evidence → open exact chat thread
mail evidence → open exact mail
CRM evidence → open exact deal
board evidence → open exact issue
```

Do not make evidence links decorative.

The user should be able to verify the claim.

---

# 20. EVIDENCE GRAPH / RELATIONSHIP VISUALIZATION

Where appropriate, show the relationship between signals.

Concept:

```text
                 Northstar Health
                       │
          ┌────────────┼─────────────┐
          │            │             │
        Chat          Mail          CRM
          │            │             │
        timing       concern       close risk
                       │
                     Board
                       │
                   launch slip
```

This can be represented as:

- connected evidence rows
- subtle relationship lines
- timeline
- radial graph
- source matrix

Do not overengineer a giant graph if it harms usability.

---

# 21. SCENARIO COMPARISON

Each important insight must have scenario paths.

For example:

```text
CURRENT PATH
Do nothing
→ procurement slips
→ implementation moves
→ deal probability decreases

INTERVENTION
Executive outreach
→ concern addressed
→ timeline clarified
→ probability stabilizes
```

The UI must let the user compare paths.

Each scenario should expose:

- assumption
- expected effect
- confidence
- timeline
- downstream consequence

Avoid pretending the fictional model is mathematically precise.

This is a product demo.

Use language such as:

- estimated
- modeled
- projected
- scenario
- assumption

---

# 22. CUSTOM WHAT-IF MODELING

Complete the "What if?" interaction.

The user should be able to modify variables.

Examples:

```text
Executive involvement
Low / Medium / High

Launch delay
0 / 2 / 4 / 8 weeks

Commercial concession
0% / 5% / 10%

Implementation staffing
Current / Increased
```

Changing a variable should update scenario outputs.

Outputs may include:

- deal confidence
- estimated close timing
- risk level
- projected outcome
- explanation of what changed

The result should be deterministic and believable.

No random numbers.

---

# 23. WHAT-IF MODELING ENGINE

Keep the math lightweight.

Example concept:

```ts
type ScenarioInputs = {
  executiveEngagement: number
  delayWeeks: number
  discountPercent: number
  staffingBoost: number
}
```

Compute a transparent derived model.

Do not build ML infrastructure.

The purpose is interaction and explainability.

Every change must visibly update the UI.

---

# 24. ONE-CLICK ACTIONS

The most important action should not simply open a modal.

It should execute a meaningful state change.

Example:

```text
Send a concise executive outreach
```

Action flow:

1. user clicks action
2. Aether explains what will happen
3. action confirmation if appropriate
4. draft/message is created
5. target workspace context is updated
6. toast/status confirms completion
7. insight becomes acted-on
8. UI reflects new state

---

# 25. DRAFT GENERATION

When an action creates a message:

- generate realistic content from the fictional context
- keep it concise
- make it appropriate for the target person/channel
- store it in Zustand
- expose it in the appropriate workspace

Example:

```ts
drafts: {
  [draftId]: {
    channelId,
    recipientIds,
    subject?,
    body,
    sourceInsightId
  }
}
```

Adapt to existing architecture.

Do not create a fake draft that disappears after navigation.

---

# 26. DRAFT STATES

Support:

```text
draft created
draft edited
draft discarded
draft sent
```

Because this is a demo, "send" can be simulated.

It should result in visible workspace state.

---

# 27. INSIGHT STATE MACHINE

Model insight state explicitly:

```text
new
viewed
snoozed
dismissed
acted
```

Actions:

- view
- snooze
- dismiss
- act
- reopen where appropriate

Persist these states in the existing Zustand persistence layer.

---

# 28. SNOOZE

Implement actual snoozing.

Possible durations:

```text
1 hour
Tomorrow
Next week
```

Because the data is fictional, a demo-time virtual clock may be preferable if already supported.

Otherwise use real timestamps carefully.

Do not leave snooze as a dummy menu item.

---

# 29. RESET DEMO

Provide a clear mechanism to reset the demo state.

Reset must restore:

- dismissed insights
- snoozed insights
- acted insights
- drafts
- UI preferences
- sensitivity
- temporary workspace changes

to the initial deterministic state.

Use the existing persistence key.

---

# 30. PRIVACY PANEL

Complete the privacy panel.

It should clearly communicate what Aether can "see" in the fictional demo.

Example:

```text
Aether currently analyzes:

✓ Chat
✓ Mail
✓ CRM
✓ Board

For this demo:
All data is fictional and stored locally.
No external workspace data is connected.
```

Explain:

- what sources are analyzed
- why the sources are used
- what actions Aether can perform
- what is stored locally
- whether external AI is enabled

Do not use legalistic fake compliance language.

---

# 31. OPTIONAL AI PATH

`src/lib/ask-aether.ts` may call xAI.

Implement graceful behavior.

### With API key

Use server-only key.

Never expose:

`XAI_API_KEY`

to the browser.

### Without API key

The application must still work.

Provide deterministic fallback modeling.

No broken loading state.

No "API key required" wall blocking the demo.

---

# 32. AI FAILURE MODES

Handle:

- timeout
- network error
- malformed response
- missing API key
- provider unavailable
- empty output

Gracefully fall back to deterministic scenario generation.

The user should never see a raw stack trace.

---

# 33. LOADING STATES

Every asynchronous interaction needs a polished loading state.

Examples:

```text
Analyzing...
Tracing signals...
Modeling scenario...
Preparing action...
```

Use subtle motion.

Do not freeze the interface.

---

# 34. EMPTY STATES

Every workspace must have intentional empty states.

Examples:

```text
No matching conversations.
No messages found.
No open board issues.
No active insights.
```

Do not display blank containers.

---

# 35. TOAST SYSTEM

Use the existing toast/state infrastructure.

Toasts should communicate meaningful actions:

```text
Insight snoozed until tomorrow
Executive outreach draft created
Northstar analysis updated
Demo state reset
```

Avoid noisy toasts for trivial UI interactions.

---

# 36. SETTINGS / SENSITIVITY

Complete sensitivity control.

UI:

```text
Quiet
Balanced
Alert
```

Explain each level briefly.

Persist preference.

The sensitivity setting should actually affect the insight list.

---

# 37. RESPONSIVE DESIGN

The entire experience must work across:

- 1440px+
- 1280px
- 1024px
- 768px
- mobile widths

Do not simply shrink desktop layouts.

For smaller screens:

- sidebar becomes drawer where appropriate
- Aether panel becomes full-screen sheet/dialog
- evidence stacks vertically
- scenario comparison becomes vertically scrollable
- tables become cards or horizontal scroll areas
- action controls remain reachable

Test at:

```text
375x812
390x844
768x1024
1280x800
1440x900
1920x1080
```

---

# 38. ACCESSIBILITY

Implement real accessibility.

Requirements:

- keyboard navigation
- visible focus indicators
- semantic buttons
- correct aria labels
- dialogs with proper focus management
- escape to close
- logical tab order
- sufficient contrast
- reduced motion support

Respect:

```css
prefers-reduced-motion
```

When motion is reduced, disable or simplify decorative animations.

---

# 39. MICRO-INTERACTIONS

Polish:

- hover states
- focus states
- press states
- drawer opening
- panel transitions
- evidence reveal
- scenario transitions
- insight status changes
- loading transitions
- success states

Keep motion subtle.

Suggested philosophy:

> 150–300ms for UI transitions, slower only for ambient decorative motion.

Do not animate everything.

---

# 40. AETHER MOTION LANGUAGE

Create a coherent animation vocabulary.

For example:

```text
ambient
signal
reveal
transition
confirmation
```

Use consistent easing and durations.

Do not create random animations per component.

---

# 41. WORKSPACE CROSS-NAVIGATION

Aether should be able to open the source context of an insight.

Example:

```text
Insight
 ↓
Evidence
 ↓
Chat thread
 ↓
Related CRM deal
 ↓
Board issue
```

The user should always know:

- where they are
- why they were taken there
- how to return

---

# 42. URL / ROUTING STRATEGY

Use TanStack Router correctly.

Do not add routes unnecessarily.

Possible route states may be represented by:

- route params
- search params
- controlled shell state

Keep `/` as the main demo route unless the repository architecture already has a more appropriate strategy.

Avoid introducing unnecessary routing complexity.

---

# 43. SSR / HYDRATION

Verify:

- no hydration mismatches
- deterministic rendering
- client-only localStorage access handled safely
- browser APIs guarded appropriately

Especially inspect Zustand persistence and any `window`/`document` access.

---

# 44. CLIENT-ONLY STATE

Make sure persisted state is not causing SSR problems.

Common danger areas:

```ts
localStorage
window
document
matchMedia
ResizeObserver
crypto.randomUUID()
Date.now()
```

Avoid nondeterministic server/client rendering.

---

# 45. DETERMINISTIC DEMO

The demo must produce the same initial state every time.

Avoid:

- random IDs at render time
- random score values
- random timestamps
- random insight ranking
- random generated scenarios

Seed fictional data statically.

---

# 46. DATE / TIME HANDLING

Use a deterministic fictional timeline for business events.

Keep:

- event ordering
- timestamps
- deadlines
- relative labels

consistent.

Do not make the core narrative depend on the user's real system clock unless already deliberately designed that way.

---

# 47. DESIGN SYSTEM CLEANUP

Audit all UI components for:

- spacing
- typography
- border radius
- shadows
- colors
- component consistency
- icon sizing
- button styles
- input styles
- panel headers
- status badges

Centralize repeated tokens where possible.

Do not introduce random one-off styles.

---

# 48. COLOR SYSTEM

Use a restrained palette.

Important concepts should have semantic colors:

```text
neutral
positive
warning
risk
action
muted
```

Risk should be visually meaningful without turning every screen red.

Aether itself should have a distinct but restrained identity.

---

# 49. DATA VISUALIZATION

Only introduce charts where they communicate something useful.

Possible visualizations:

- risk trend
- deal stage progression
- scenario delta
- evidence timeline
- signal strength

Avoid decorative charts.

---

# 50. PIPELINE EXPERIENCE

The CRM pipeline should feel realistic.

Include:

```text
Lead
Discovery
Validation
Proposal
Negotiation
Closed
```

Northstar should occupy a meaningful stage.

Interactions:

- click deal
- inspect details
- inspect recent activity
- inspect related Aether insight
- return to workspace

---

# 51. DEAL DETAIL

Create a polished deal detail surface containing:

- account
- value
- close date
- owner
- stage
- health
- recent activity
- contacts
- associated risks
- Aether signals

The deal page should tell a coherent story.

---

# 52. CHAT EXPERIENCE

Chat should feel like a real enterprise workspace.

Include:

- channel list
- message list
- timestamps
- avatars/initials
- sender metadata
- message grouping
- active channel
- contextual highlights where appropriate

When the user opens evidence from Aether, highlight the relevant message.

---

# 53. MAIL EXPERIENCE

Mail should support:

- inbox list
- selected message
- thread
- sender
- subject
- timestamps
- message body
- attachments indicator where useful
- unread/read state

Northstar-related email should have meaningful business context.

---

# 54. BOARD EXPERIENCE

Board should support:

- columns
- cards
- priority
- owner
- labels
- due date
- selected issue
- issue detail

Northstar implementation or deployment tasks should connect to the central story.

---

# 55. SEARCH

Where appropriate, implement lightweight workspace search.

Search should cover:

- people
- chat
- mail
- deals
- issues

Since everything is local static data, implement deterministic client-side filtering.

Do not add a backend search service.

---

# 56. COMMAND PALETTE

If the project already contains a command/search infrastructure, complete it.

Potential commands:

```text
Open Chat
Open Mail
Open Pipeline
Open Board
Open Aether
Show Northstar
Change sensitivity
Reset demo
```

Keyboard shortcut:

```text
Cmd/Ctrl + K
```

Only implement this if it fits naturally into the existing architecture.

---

# 57. KEYBOARD EXPERIENCE

Useful shortcuts may include:

```text
Cmd/Ctrl + K → command palette
Esc → close overlay
J/K → navigate lists where natural
Enter → open focused item
```

Do not force keyboard shortcuts where they are unnatural.

---

# 58. MOBILE AETHER EXPERIENCE

On mobile:

Aether should become the dominant experience.

The user should be able to:

1. open insight
2. read summary
3. inspect evidence
4. compare scenarios
5. take action

without horizontal scrolling.

---

# 59. ERROR BOUNDARIES

Add or improve error boundaries where needed.

The entire product should not crash because one optional component failed.

Show useful fallback UI.

---

# 60. TYPE SAFETY

Do not weaken TypeScript.

Never use:

```ts
any
```

to bypass a problem.

Prefer:

- explicit types
- discriminated unions
- typed helpers
- safe narrowing
- schema validation where useful

---

# 61. CODE QUALITY

Maintain:

- small focused components
- predictable state
- reusable primitives
- minimal duplication
- clear naming
- no dead code
- no unused imports
- no debugging statements
- no temporary hacks

Do not perform large unnecessary rewrites.

---

# 62. TESTING

Existing pure-JS tests currently pass.

Do not break them.

Expand coverage for important behavior.

At minimum test:

## Insight ranking

```text
Quiet
Balanced
Alert
```

produce different visible sets.

## State transitions

```text
new → viewed
new → dismissed
new → snoozed
new → acted
```

## Action flow

A recommended action creates the expected draft/state change.

## What-if model

Input changes produce deterministic output changes.

## Reset

Reset returns the application to its initial state.

---

# 63. PLAYWRIGHT SMOKE TESTS

Create meaningful browser tests covering the complete main narrative.

Minimum journey:

```text
Open app
↓
Intro / workspace
↓
Open Aether
↓
Open Northstar insight
↓
Inspect evidence
↓
Open source context
↓
Return to insight
↓
Open scenario modeling
↓
Change variable
↓
Observe updated result
↓
Trigger recommended action
↓
Verify draft/state
↓
Dismiss or snooze insight
↓
Verify persisted state
↓
Reset demo
↓
Verify clean initial state
```

Also test mobile viewport behavior.

---

# 64. CONSOLE CLEANLINESS

Run the application and verify:

- no console errors
- no hydration warnings
- no failed requests
- no React warnings
- no accessibility warnings that are caused by implementation
- no missing asset errors

The Playwright suite should explicitly fail on browser console errors where appropriate.

---

# 65. PRODUCTION BUILD

Verify:

```bash
npm run build
```

or the repository's correct production build command.

Fix:

- bundling issues
- SSR issues
- asset issues
- import issues
- route issues

Do not declare completion until the production build succeeds.

---

# 66. LINT / FORMAT

Run the repository's actual scripts.

Typical checks:

```bash
npm run lint
npm run format
npm run test
npm run build
```

Do not invent scripts that do not exist.

Inspect `package.json` first.

---

# 67. DEPENDENCY DISCIPLINE

Do not add dependencies casually.

Before adding any dependency:

1. verify whether existing libraries already solve the problem
2. use project conventions
3. only add a dependency when materially beneficial

Do not replace existing libraries with alternatives.

---

# 68. NO PLACEHOLDER UX

Search the codebase for things such as:

```text
TODO
FIXME
coming soon
placeholder
lorem ipsum
sample text
test test
click here
fake loading
```

Every user-facing placeholder must either be:

- replaced
- removed
- or intentionally retained as part of the fictional product experience

No accidental unfinished UI should remain.

---

# 69. NO DEAD BUTTONS

Audit every:

- button
- menu item
- tab
- icon button
- dropdown option
- link
- card action

Every interactive element must either:

- perform an action
- open a relevant context
- change state
- navigate
- or clearly be intentionally disabled

No fake interactions.

---

# 70. PERSISTENCE

Verify Zustand persistence thoroughly.

Persist:

- sensitivity
- dismissed insights
- snoozed insights
- acted insights
- drafts
- relevant UI preferences

Do NOT persist transient visual state such as:

- hover
- temporary animation state
- loading state
- DOM refs

unless there is an explicit reason.

---

# 71. PRIVACY / DEMO RESET

The product must make it obvious that this is a fictional demo.

Good language:

```text
Palisade demo workspace
Synthetic company data
Local demo state
Optional external AI modeling
```

Do not make claims about security certifications, compliance, or enterprise readiness that are not actually implemented.

---

# 72. README COMPLETION

Update README.md to accurately describe:

- what Aether is
- product story
- architecture
- stack
- project structure
- running locally
- environment variables
- optional xAI setup
- testing
- production build
- demo behavior
- fictional/static-data disclaimer

Preserve the creative branding already present.

Do not delete useful existing documentation.

---

# 73. AGENTS.md

Read and respect existing `AGENTS.md`.

Do not override project-specific rules.

If there are conflicts between this prompt and repository-specific instructions, follow the repository instructions unless they clearly contradict the product requirements.

---

# 74. ENVIRONMENT VARIABLES

Optional XAI support:

```env
XAI_API_KEY=
```

The project should run normally when empty.

Never expose it through:

- client bundles
- public runtime configuration
- DOM
- browser state
- logs

---

# 75. SECURITY HYGIENE

Even though this is a demo:

- do not hardcode secrets
- do not log API keys
- do not inject raw HTML unnecessarily
- sanitize dynamic rendering where applicable
- validate external/AI outputs before rendering
- avoid unsafe `dangerouslySetInnerHTML`

---

# 76. PERFORMANCE

Keep the demo fast.

Avoid:

- unnecessary rerenders
- huge component trees
- expensive calculations on every render
- repeated filtering of the entire world dataset
- large animation workloads

Use memoization only where beneficial.

Do not prematurely optimize everything.

---

# 77. LOADING PERFORMANCE

The first screen should become usable quickly.

Avoid shipping unnecessary heavyweight features to the initial client bundle.

Lazy-load large secondary experiences when that fits TanStack/Vite conventions.

---

# 78. ANIMATION PERFORMANCE

Prefer:

```text
transform
opacity
filter
```

over expensive layout animations.

Avoid animation loops that consume CPU continuously.

Aether's ambient animation should remain lightweight.

---

# 79. UX WRITING

Use concise, intelligent product language.

Prefer:

```text
Aether noticed a pattern.
```

over:

```text
AI ALERT! HIGH RISK DETECTED!!!
```

Prefer:

```text
Three signals now point in the same direction.
```

over:

```text
CRITICAL BUSINESS INTELLIGENCE WARNING
```

The voice should be:

- calm
- precise
- confident
- human
- analytical

---

# 80. CENTRAL NARRATIVE

The Northstar story should be discoverable but not forced.

The user should gradually understand:

### Signal 1

A chat conversation indicates timing pressure.

### Signal 2

An email contains concern / hesitation.

### Signal 3

The CRM indicates a changing deal condition.

### Signal 4

A board item reveals implementation delay or operational friction.

Aether connects all four.

Then:

```text
Evidence
↓
Interpretation
↓
Scenario
↓
Action
```

This is the heart of the product.

---

# 81. INSIGHT DETAIL FORMAT

Aim for this structure:

```text
┌─────────────────────────────────────────┐
│ AETHER                                  │
│                                         │
│ Northstar Health is showing signs of   │
│ procurement hesitation.                 │
│                                         │
│ Confidence                 87%           │
│                                         │
│ Why this matters                         │
│ Three recent signals point to...        │
│                                         │
│ Evidence                                │
│ ──────────────────────────────────────  │
│ Chat • Maya Chen • 2h ago               │
│ Mail • Daniel Ross • Yesterday          │
│ CRM  • Northstar Health • Today         │
│ Board • Launch issue • Today            │
│                                         │
│ Scenario                                │
│ ┌──────────────┬──────────────────────┐ │
│ │ Current path │ Intervention          │ │
│ │ ...          │ ...                   │ │
│ └──────────────┴──────────────────────┘ │
│                                         │
│ What if...?                              │
│ [controls]                               │
│                                         │
│ Recommended action                       │
│ [Prepare executive outreach]             │
└─────────────────────────────────────────┘
```

Use the existing design system rather than reproducing this literally.

---

# 82. ACTION CONFIRMATION

For important actions:

Use a concise confirmation:

```text
Prepare executive outreach?

Aether will create a draft using the latest
Northstar context and place it in Mail.
```

Buttons:

```text
Prepare draft
Cancel
```

After completion:

```text
Draft prepared.
```

---

# 83. INSIGHT AFTER ACTION

Once acted upon:

The insight should visibly change state.

Example:

```text
ACTED
Executive outreach draft prepared 2m ago
```

The original insight should remain inspectable.

Do not simply delete it.

---

# 84. DISMISSAL BEHAVIOR

Dismissed insights should disappear from the active Aether queue.

They should still be recoverable through a historical/state view if that already fits the design.

Do not permanently destroy them.

---

# 85. SNOOZED INSIGHT BEHAVIOR

A snoozed insight should disappear temporarily from the active queue.

Its state should be visible in an appropriate history/status area.

---

# 86. EMPTY AETHER STATE

When no active insights remain:

Create a beautiful intentional empty state.

Example concept:

```text
Nothing needs your attention.

Aether is still watching the signal.
```

Do not show a generic "No data" message.

---

# 87. MULTI-INSIGHT EXPERIENCE

The five insights should not all feel identical.

Give each a different:

- business context
- evidence mix
- scenario
- action
- narrative

Avoid cloning one card five times.

---

# 88. SECONDARY INSIGHTS

Not every insight needs to revolve around Northstar.

Create broader fictional workplace situations such as:

- staffing bottleneck
- customer expansion opportunity
- renewal risk
- delivery issue
- unusual operational dependency

However, keep Northstar as the primary product narrative.

---

# 89. INSIGHT TAXONOMY

Possible categories:

```text
Risk
Opportunity
Dependency
Timing
Customer
Operations
Revenue
```

Use a restrained visual distinction.

---

# 90. CONFIDENCE PRESENTATION

Confidence should be interpretable.

Instead of only:

```text
92%
```

you may present:

```text
92% confidence
Strong signal
```

or:

```text
High confidence
3 corroborating sources
```

Do not imply statistical scientific validity.

---

# 91. SOURCE COUNT

Show supporting source count when useful:

```text
4 sources
```

This reinforces Aether's core value proposition:

> cross-tool synthesis.

---

# 92. TIMELINE

For high-value insights, consider a compact chronological timeline:

```text
Mon 09:12  Chat concern appears
Tue 14:40  Email hesitation
Wed 10:05  CRM probability changes
Wed 15:20  Delivery issue escalates
```

This makes the causal narrative easier to understand.

---

# 93. INFORMATION HIERARCHY

Every major surface should answer, in order:

1. What happened?
2. Why does it matter?
3. What supports it?
4. What could happen next?
5. What can I do?

Do not bury the action under excessive data.

---

# 94. NO CHATBOT-FIRST DESIGN

Do not turn Aether into:

```text
Ask me anything...
```

The primary interface is insight-driven.

A conversational interface may exist as an enhancement, but it must not dominate the product.

---

# 95. OPTIONAL AETHER ASK MODE

If the current implementation contains an "Ask Aether" feature, keep it contextual.

Example:

```text
Why is this risky?
What evidence supports this?
What changes the outcome?
Why now?
```

These should use current insight context.

Do not implement a generic disconnected chatbot.

---

# 96. SERVER FUNCTION QUALITY

Inspect `src/lib/ask-aether.ts`.

Ensure:

- schema validation
- safe error handling
- server-only secret usage
- deterministic fallback
- timeouts
- clear return types

Do not let provider errors leak to the UI.

---

# 97. COMPONENT BOUNDARIES

Keep domain boundaries clear:

```text
workspace/
  presentation of fictional workplace

aether/
  intelligence / insight presentation

lib/world.ts
  fictional domain state

lib/store.ts
  application state

lib/ask-aether.ts
  optional AI intelligence
```

Do not move all application logic into one giant component.

---

# 98. STATE ARCHITECTURE

Keep derived state derived.

Avoid storing redundant values if they can be calculated from source state.

For example, do not persist:

```text
activeInsightCount
```

if it can be computed from:

```text
insights
dismissed
snoozed
acted
sensitivity
```

---

# 99. COMPONENT API QUALITY

Reusable components should have clear typed props.

Avoid giant boolean prop combinations such as:

```tsx
<Card
  compact
  dense
  isDark
  insidePanel
  withBorder
  ...
/>
```

Prefer composition where appropriate.

---

# 100. FINAL AUDIT

After implementation, perform a final repository audit.

Search for:

```text
TODO
FIXME
console.log
debugger
any
eslint-disable
ts-ignore
placeholder
coming soon
```

Review each occurrence.

Do not blindly remove legitimate exceptions; verify each one.

---

# 101. BROWSER QA

Manually inspect:

## Desktop

```text
1920 × 1080
1440 × 900
1280 × 800
```

## Tablet

```text
1024 × 768
768 × 1024
```

## Mobile

```text
390 × 844
375 × 812
```

Check:

- no overflow
- no clipped content
- no broken fixed elements
- no unusable dialogs
- no inaccessible actions
- no accidental horizontal scrolling
- no broken sticky regions

---

# 102. VISUAL QA

Pay particular attention to:

- alignment
- whitespace
- typography
- panel density
- visual hierarchy
- consistency
- transition quality
- icon alignment
- button sizing
- modal proportions
- sidebar width
- content max-width
- mobile spacing

The final product must look intentionally designed.

---

# 103. FINAL TEST MATRIX

Before completion verify:

```text
[ ] npm install works
[ ] dev server starts
[ ] route / loads
[ ] SSR works
[ ] hydration clean
[ ] no console errors
[ ] TypeScript clean
[ ] ESLint clean
[ ] tests pass
[ ] Playwright smoke tests pass
[ ] production build succeeds
[ ] desktop works
[ ] mobile works
[ ] persistence works
[ ] reset works
[ ] all insights work
[ ] evidence navigation works
[ ] scenarios work
[ ] what-if model works
[ ] actions work
[ ] drafts work
[ ] sensitivity works
[ ] privacy panel works
[ ] optional AI fallback works
[ ] README updated
```

---

# 104. IMPORTANT IMPLEMENTATION PRINCIPLE

Do not interpret "100% complete" as:

> "all screens exist."

Interpret it as:

> **Every major concept in the product has a believable interaction, coherent state, meaningful feedback, and a polished visual implementation.**

---

# 105. IMPLEMENTATION ORDER

Work in this order.

## Phase 1 — Audit

Understand the existing implementation completely.

## Phase 2 — Fix structural problems

Resolve:

- broken imports
- state bugs
- routing issues
- hydration problems
- data inconsistencies
- component architecture problems

## Phase 3 — Finish workspace

Complete:

- Chat
- Mail
- CRM
- Board

## Phase 4 — Finish Aether

Complete:

- Orb
- Intro
- Insight queue
- Insight panel
- Evidence
- Scenario comparison
- What-if modeling
- Privacy
- Actions

## Phase 5 — State

Complete:

- persistence
- snooze
- dismiss
- acted
- drafts
- reset
- sensitivity

## Phase 6 — Cross-surface integration

Ensure:

```text
Aether ↔ Chat
Aether ↔ Mail
Aether ↔ CRM
Aether ↔ Board
```

are fully connected.

## Phase 7 — UX polish

Refine:

- motion
- spacing
- typography
- interaction states
- responsiveness
- accessibility

## Phase 8 — Testing

Run:

- unit/pure JS tests
- Playwright
- lint
- formatting
- build

## Phase 9 — Final cleanup

Remove:

- dead code
- accidental placeholders
- debug logging
- broken states
- unused assets
- inconsistent copy

## Phase 10 — Documentation

Update README and any project documentation necessary.

---

# 106. DO NOT DO THESE THINGS

Do NOT:

- rewrite the application unnecessarily
- replace TanStack Start
- replace Zustand
- replace Tailwind
- introduce a database for the demo
- require authentication
- require an API key
- invent external workspace integrations
- make up non-existent product requirements
- remove existing good functionality
- flatten the visual design into generic shadcn cards
- turn the app into a conventional analytics dashboard
- replace fictional data with real-world data
- add random behavior
- hide important interactions behind unexplained icons
- ship broken buttons
- leave console errors
- ignore mobile
- weaken TypeScript for convenience

---

# 107. DECISION RULE WHEN SOMETHING IS UNCLEAR

When encountering ambiguity:

1. prefer existing repository conventions
2. preserve the current product vision
3. choose the simplest implementation
4. favor deterministic behavior
5. favor user clarity
6. avoid adding infrastructure
7. avoid unnecessary dependencies
8. keep the product fictional and self-contained

Do not stop for clarification when a reasonable implementation can be inferred.

---

# 108. EXPECTED FINAL OUTPUT FROM THE CODING AGENT

At the end, provide a concise implementation report containing:

## Completed

What was implemented.

## Fixed

Important bugs/issues resolved.

## Tests

Exact commands and results.

Example:

```text
Tests: 27/27 passed
Playwright: 8/8 passed
Lint: passed
Build: passed
```

## Remaining

Only include genuinely remaining issues.

If nothing meaningful remains:

```text
No known blocking issues remain.
```

## Key user journey verified

Explain that the complete flow works:

```text
Northstar signal
→ evidence
→ scenario
→ what-if
→ action
→ draft
→ persisted state
```

---

# 109. MOST IMPORTANT SUCCESS CRITERION

When the final app is opened for the first time, a technically sophisticated user should immediately understand:

> **Aether is not another dashboard. It is an intelligent layer that connects weak signals across a company's workspace and turns them into decisions.**

The Northstar narrative should make that concept tangible within the first few minutes of interaction.

---

# 110. EXECUTION INSTRUCTION

Start now.

Do not merely describe what should be implemented.

**Inspect the existing repository and implement the missing functionality directly.**

Work incrementally.

After every substantial change:

1. type-check
2. test
3. inspect the UI
4. fix regressions
5. continue

Do not stop after the first successful build.

The goal is the **finished Aether product demo**, not a partial implementation.

**Do not declare success until the full definition-of-done checklist has been verified.**