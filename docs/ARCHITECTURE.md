# MA VIE — Architecture

> **Status:** living document. Phases 1–2 are implemented; the systems in
> **§5 Permanent Product Decisions** are committed decisions, scheduled
> incrementally in [`ROADMAP.md`](./ROADMAP.md). Nothing here authorizes a
> rebuild of working code — new systems are added alongside what exists.

MA VIE is a personal life-management app for a dental student (6th year /
intern) who is also learning German (Momente A1–B2). It is **not** a finance
app — there is no budgeting, income or expense tracking.

---

## 1. Tech stack

| Concern            | Choice                                             |
| ------------------ | -------------------------------------------------- |
| Framework          | Next.js 16 (App Router, Turbopack, Cache Components)|
| Language           | TypeScript (strict)                                |
| Styling            | Tailwind CSS v4 (CSS-first `@theme` tokens)        |
| Icons              | lucide-react                                       |
| Theming            | next-themes (class strategy, light/dark/system)    |
| Class utility      | clsx + tailwind-merge (`cn`)                       |
| Cloud backend      | Supabase — **planned, not yet integrated**         |

## 2. Directory structure (current)

```
src/
├─ app/
│  ├─ layout.tsx            Root layout: fonts, <html lang/dir>, providers
│  ├─ globals.css           Design tokens (Navy/White/Beige/Gold), light+dark
│  └─ (app)/                Shared shell route group
│     ├─ layout.tsx         Wraps every page in <AppShell> (sidebar + topbar)
│     ├─ page.tsx           Dashboard (the only module with real content)
│     ├─ settings/          Editable user profile
│     └─ {planner,german,dentistry,habits,fitness,journal}/
│                           Placeholder routes (ModulePlaceholder)
├─ components/
│  ├─ providers/            Theme, Language, UserProfile, AppProviders
│  ├─ layout/               AppShell, Sidebar, Topbar, Brand, toggles
│  ├─ ui/                   Reusable primitives (Button, Card, Progress, …)
│  ├─ dashboard/            Dashboard sections
│  ├─ modules/              ModulePlaceholder
│  └─ settings/             SettingsView
├─ i18n/                    config + dictionaries (ar = source of truth, fr)
└─ lib/                     utils, navigation, dashboard-meta, datetime, format
```

## 3. Core systems (implemented)

- **Internationalization** — lightweight React context (no locale routing).
  Arabic (`ar`) is the default and **RTL**; French (`fr`) is LTR. `ar.ts` is the
  typed source of truth; every locale must match its keys. Language is persisted
  to `localStorage` and drives `<html lang/dir>`.
- **Number formatting** — `src/lib/format.ts` is the single source of truth.
  Arabic uses **Western digits** (`ar-DZ-u-nu-latn`), French uses `fr-FR`.
  All dates, times, counters, percentages and (future) charts route through it.
- **Theming & design system** — semantic CSS variables in `globals.css`
  (`--background`, `--primary`, `--accent`, …) with a `.dark` block; Tailwind v4
  maps them to utilities. Refined Navy / White / Beige / subtle Gold.
- **User profile** — `UserProfileProvider` holds the editable user name
  (persisted), editable at `/settings`. No fictional placeholder names.
- **Module system** — each life area is a route under `(app)/`. Unbuilt modules
  render a consistent `ModulePlaceholder` so navigation never 404s. New modules
  slot in without touching the shell.

### Modules (the 7 life areas)

Dashboard · My Planner · German Academy (Momente A1–B2) · Dentistry ·
Habits & Discipline · Fitness & Health · Goals & Personal Journal.

---

## 5. Permanent product decisions

These three decisions are **committed** and shape every module from here on.
They are introduced incrementally (see roadmap); this section defines the
target architecture so new work aligns with it.

### 5.1 Integrated, context-aware AI assistant

**Decision.** The assistant is available **contextually inside every major
module** (German Academy, Dentistry, Planner, Fitness, Habits, …). A standalone
assistant page may exist, but it is **never the only way** to reach the
assistant.

**Target architecture.**

- **`AssistantProvider`** (app-level, inside `AppProviders`) owns conversation
  state and exposes `useAssistant()`.
- **Context registry** — each module publishes its current context with a
  `useAssistantContext({ module, data })` hook (e.g. the German lesson open, the
  task being edited). The provider keeps the active context so prompts are
  grounded in "where the user is".
- **Surfaces** — a persistent launcher in the `AppShell` (e.g. a dockable panel
  / command surface) available on every route, plus optional inline entry points
  within modules (e.g. "Explain this lesson", "Draft a study plan"). The panel
  reads the active module context automatically.
- **LLM backend** — Claude (Anthropic) via the Claude API, wired in a later
  phase. The UI and context plumbing are built first against a stubbed
  responder so the surfaces work before the backend exists.
- **Privacy** — assistant requests never include secrets; module context is
  explicit and reviewable.

**Non-goals (now).** No live model calls, no per-module fine-tuning. Build the
provider, the context registry and one shell surface first.

### 5.2 Moderate achievement system

**Decision.** Elegant **points, achievements, weekly goals and streaks** —
professional and motivating, **not overly gamified** (no loud badges, confetti
spam, or manipulative loops).

**Target architecture.**

- **Event log** — user actions (task completed, lesson finished, habit checked,
  workout logged) emit typed domain events through the data layer.
- **Achievement engine** — pure functions derive points, streaks and unlocked
  achievements from the event log (deterministic, testable, replayable).
- **State** — `AchievementsProvider` exposes current points, active streaks and
  weekly-goal progress via selectors.
- **UI (restrained)** — reuse existing patterns: the dashboard **Weekly Goals**
  card (already built) becomes achievement-aware; a small points/streak chip in
  the header; a quiet achievements view. Tone matches the premium minimalist
  design — subtle gold accents, no noise.

**Non-goals (now).** No leaderboards, no social comparison, no notifications
spam.

### 5.3 Offline-first capabilities

**Decision.** Essential features work **offline**. Local persistence, a
synchronization queue, conflict handling and automatic sync on reconnect.
Supabase is the cloud backend, added later. **User changes are never silently
discarded.**

**Target architecture.**

- **Repository layer** — modules read/write through repository interfaces
  (`TaskRepository`, `LessonRepository`, …), never a backend SDK directly. This
  lets the source swap between local-only and local+cloud without touching
  module code.
- **Local persistence** — IndexedDB (via a thin wrapper such as `idb`/Dexie) as
  the primary store; the UI always reads local first for instant, offline-capable
  rendering.
- **Mutation queue (outbox)** — every write is recorded as a durable, ordered
  mutation. Mutations persist until the server confirms them; this is what
  guarantees no silent data loss.
- **Connectivity & sync** — an online/offline detector drives an automatic sync
  worker that flushes the outbox when connectivity returns.
- **Conflict handling** — records carry `updated_at` / version metadata. Default
  resolution is last-write-wins with detection; genuine conflicts are **surfaced
  to the user** rather than dropped, with both versions preserved.
- **Supabase (later)** — becomes the cloud implementation behind the
  repositories and the sync target. No credentials or client are added until
  that phase.

**Non-goals (now).** No Supabase client, no real-time subscriptions. Build the
repository interfaces and local persistence first, behind the existing UI.

---

## 6. Cross-cutting principles

- **Incremental & non-destructive.** Add systems alongside working code; do not
  rebuild shipped components.
- **Modular.** Each life area is independent; shared concerns live in providers
  and `lib/`.
- **Localized & RTL-correct.** All new UI strings go in both dictionaries;
  numbers route through `lib/format.ts`.
- **Local-first data access.** New stateful features read/write through
  repositories, ready for the offline-first layer.
- **Restraint.** Professional, premium, minimal — motivating without noise.
