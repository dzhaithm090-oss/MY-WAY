# MA VIE — Development Roadmap

> **Vision:** *MA VIE — Your Personal Life Operating System.* A real, high-quality
> product (not a prototype): an intelligent system for managing personal life,
> study, health, growth and goals. Every feature must be backed by **real logic
> and real persisted data** — no decorative UI, no fake data presented as real.
>
> Incremental and non-destructive. Each phase ships on top of the last without
> rebuilding working components, and is tested before the next begins.
> See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for the committed design decisions.

## The 8 sections

Dashboard · My Planner · Dentistry (Medical Academy) · Deutsch Academy (A1–B2) ·
Habits · My Goals · Fitness · Journal — plus the cross-cutting systems:
**MA VIE AI**, **Smart Analytics**, **Focus Mode**, **Achievements**,
**Offline & Sync**, **Security/Privacy**.

---

## ✅ Already built (Phases 1–2)

| Area | State |
| --- | --- |
| Project setup (Next.js 16 + TS + Tailwind v4) | ✅ |
| Responsive `AppShell` (sidebar + topbar), navigation | ✅ |
| Design system (Navy/Beige/Gold tokens), light/dark | ✅ |
| i18n (Arabic RTL default + French), Western digits in AR | ✅ |
| Dashboard UI (overview, tasks, weekly goals, activity, quick access) | ✅ **sample data only** |
| Module routes as placeholders | ✅ UI shell only |
| Editable user profile (`/settings`, persisted name) | ✅ (localStorage) |

## ❌ Gap snapshot (vision vs. reality)

- **No data layer / persistence** — the single biggest gap. Nothing survives a
  refresh except the profile name. **This blocks every "real feature".**
- **All module functionality missing** — Planner, Dentistry, Deutsch, Habits,
  Goals, Fitness, Journal are placeholder screens.
- **Missing a dedicated "My Goals" section** — vision wants 8 modules; current
  nav has 7 and merges Goals into Journal. Needs splitting.
- **No AI, Analytics, Focus Mode, Achievements engine, Offline/Sync, Auth.**

---

## Guiding principles

1. **Real over decorative.** A feature isn't done until it reads/writes real
   persisted data with working logic and a complete UX.
2. **Local-first.** New stateful features go through the repository + local
   persistence layer, ready for offline and future cloud sync.
3. **Vertical slices.** Prefer shipping one module end-to-end over many half UIs.
4. **No silent data loss**, ever (outbox + conflict handling).
5. **Test each phase** (build + lint + manual/automated checks) before moving on.
6. **Modular & multi-user-ready** so MA VIE can become a commercial product.

---

## Foundations (must precede real features)

### Phase 1 — Local-first data foundation + first real module (Planner/Tasks)
_The backbone. Proves the architecture with one real, persisted feature._

- Local database (IndexedDB) + typed schema and a **repository layer**
  (`TaskRepository`, …) that UI uses instead of any backend SDK.
- **Reactive reads** so the UI updates live when data changes.
- **Mutation outbox** scaffold (durable, ordered writes) — ready for sync, no
  cloud yet.
- First real feature: **Tasks** — create / edit / complete / delete / reorder,
  due dates, persisted offline. The Dashboard's tasks + the Planner read the
  **same real data** (no more sample array).
- **Tests:** unit tests for the repository, build + lint, manual CRUD + reload.

### Phase 2 — App data model & shared domain
- Entities for the whole product (tasks, events, habits, goals, lessons,
  workouts, journal entries, study sessions) + a shared **domain event log**
  (feeds Analytics & Achievements later).

---

## Module slices (each becomes real, in priority order)

- **Phase 3 — Planner (full):** Daily/Weekly/Monthly views, Calendar, Time
  Blocking, task duration, deadlines, recurrence, reminders, **Quick Capture**.
  *My Perfect Day* and smart re-distribution come later (needs AI) and **never
  change the schedule without user approval.**
- **Phase 4 — Habits:** habit CRUD, daily tracker, frequency, streaks, weekly/
  monthly stats. Simple and motivating, low pressure.
- **Phase 5 — My Goals** (new nav section): daily→yearly goals, break into
  milestones, deadlines, progress %, timeline, achievements log.
- **Phase 6 — Focus Mode:** Pomodoro timer, session logging, current-task link,
  focus stats, structured breaks. (Feeds time analytics.)
- **Phase 7 — Journal:** daily entries, mood tracker, day rating, search.
  Private & secured.
- **Phase 8 — Fitness:** weight/height, weight trend, workout tracker (sets/
  reps/weights), training days, nutrition/calories, water, sleep, body
  measurements, progress charts.
- **Phase 9 — Deutsch Academy:** lessons by level/book, Vocabulary Bank, Grammar
  Map, Smart Flashcards with **Spaced Repetition (1/3/7/14/30 days)**, Sentence
  Builder, Mistake Notebook, progress tracker, Goethe B2 prep.
- **Phase 10 — Dentistry:** lesson library/references by specialty, notes,
  flashcards, Active Recall, Quiz/Exam modes, topic mastery, Clinical Cases,
  Diagnosis & Treatment Planning, Clinical Skills Tracker, radiology section.

## Cross-cutting systems

- **Phase 11 — Smart Analytics:** Daily/Weekly/Monthly reports, productivity,
  learning progress, habit consistency, goal completion, time distribution,
  **Weekly Review** (done / not done / where time went / strengths & weaknesses
  / suggestions). Built from the domain event log.
- **Phase 12 — Achievements (moderate):** points, badges, achievements,
  milestones, progress levels — elegant, no notification spam.
- **Phase 13 — MA VIE AI (UI + context):** `AssistantProvider`, per-module
  context registry, shell launcher present in every section + inline entry
  points. Stubbed responder first; explains its reasoning; never edits important
  data without approval.
- **Phase 14 — MA VIE AI (backend):** Claude (Anthropic) via Claude API;
  grounded, privacy-safe prompts; central cross-section assistant (opt-in).
- **Phase 15 — Dashboard customization:** user-arrangeable widgets.
- **Phase 16 — Auth, Supabase & Sync:** Supabase as cloud backend behind the
  repositories; per-user data isolation; outbox flush on reconnect; **conflict
  handling surfaced to the user**; backup/restore; secure journal.

---

## Dependency notes

- **Everything depends on Phase 1** (data layer). It is non-negotiable first.
- **Analytics & Achievements** depend on modules emitting domain events → after
  a few modules exist.
- **AI backend** depends on module context + Claude API.
- **Supabase/Auth is deliberately last** among infrastructure: local-first must
  be proven before the cloud is added. Order may shift with priorities, but
  **no phase rebuilds a shipped component.**
