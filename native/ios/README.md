# MY WAY — iOS Widgets (native WidgetKit)

> **Honest status.** The Swift/WidgetKit code in this folder is **source to be
> built on a Mac with Xcode**. It was **NOT built, signed, or tested** in the
> environment where it was generated (Windows, no Xcode, no Apple Developer
> account). Do **not** assume the widgets run on iPhone until you complete the
> steps below on macOS and test on a device/simulator.

MY WAY is a Next.js web app. Apple does **not** expose WidgetKit to web/PWA, so
real Home-/Lock-Screen widgets require wrapping the app in a native shell
(Capacitor) plus a WidgetKit extension that reads a shared snapshot.

## What already works in the web app (built & tested here)

- **Real data snapshot** — `src/lib/widgets/snapshot.ts` builds a
  `WidgetSnapshot` from the existing repositories (tasks, habits, goals,
  planner, German/Dental learning engine, achievements/points, weekly goals,
  journal, a daily motivation line). No fabricated values; empty data → zeros.
  _Sleep is intentionally omitted — the app has no sleep data source yet._
- **Publishing** — `src/lib/widgets/bridge.ts` sends the snapshot to the native
  `WidgetBridge` plugin when present, else caches it in `localStorage`.
- **Auto-refresh** — `src/components/widgets/WidgetSync.tsx` (mounted in the app
  shell) rebuilds & publishes on load and whenever the app regains focus.
- **Deep links** — `src/lib/widgets/deeplinks.ts` maps `myway://<section>` to the
  existing routes and resolves incoming links.

All of the above is covered by `src/lib/widgets/*.test.ts`.

## Files here

| File | Role |
|------|------|
| `MyWayWidgets/MyWayWidgets.swift` | The Widget Extension: snapshot model, timeline provider (reads the App Group), glassmorphism design system, Small/Medium/Large + Lock-Screen widgets, deep links. |
| `plugin/WidgetBridgePlugin.swift` / `.m` | Capacitor plugin: writes the snapshot JSON into the App Group and calls `WidgetCenter.reloadAllTimelines()`. |
| `plugin/webWidgetBridge.ts` | Optional typed JS registration of that plugin. |

## Build steps (macOS + Xcode required)

1. **Add Capacitor to the web app**
   ```bash
   npm i @capacitor/core @capacitor/app
   npm i -D @capacitor/cli
   npx cap init "MY WAY" com.myway.app
   # Build a static/export or point the server url at your deployed PWA.
   npx cap add ios
   ```
2. **App Group** — in the Apple Developer portal create
   `group.com.myway.app`. In Xcode add the **App Groups** capability with that
   id to **both** the app target **and** the widget extension target. If you
   change the id, update it in `MyWayWidgets.swift` (`SnapshotStore.appGroup`)
   and `WidgetBridgePlugin.swift`.
3. **Widget Extension** — Xcode ▸ File ▸ New ▸ Target ▸ *Widget Extension*
   (name `MyWayWidgets`, include Live Activity: no). Replace the generated file
   with `MyWayWidgets/MyWayWidgets.swift`.
4. **Bridge plugin** — add `plugin/WidgetBridgePlugin.swift` and `.m` to the
   **app** target. Rebuild; the web `bridge.ts` will detect `WidgetBridge`
   automatically and start feeding real data into the App Group.
5. **URL scheme + deep links** — register the `myway` URL scheme in the app
   target (Info ▸ URL Types). Handle taps in the web app:
   ```ts
   import { App } from "@capacitor/app";
   import { resolveWidgetPath } from "@/lib/widgets/deeplinks";
   App.addListener("appUrlOpen", ({ url }) => {
     const path = resolveWidgetPath(url);
     if (path) router.push(path); // next/navigation router
   });
   ```
6. **Run & test** — `npx cap open ios`, select a device/simulator, run. Long-
   press the Home Screen / Lock Screen ▸ add the MY WAY widgets.

## Widgets included in the source

- **Small:** launcher (logo + gradient → `myway://home`), no stats.
- **Medium:** Daily Progress, My Goals, Habits Tracker, Daily Tasks, Learning
  (German + Dental), Weekly Analytics, My Routine, Achievements, Journal
  Reminder, Daily Motivation.
- **Large:** MY WAY Dashboard, Quick Access grid, My Goals Dashboard, My
  Learning Dashboard, My Statistics.
- **Lock Screen:** circular (daily %), rectangular (tasks + streak), inline.

All of these are wired to real snapshot fields — none invent data. Any other
variant from the brief (e.g. a per-habit list dashboard) needs a matching field
added to `WidgetSnapshot` first; copy an existing `Widget` struct, swap the
fields and the `widgetURL`, and add it to `MyWayWidgetBundle`.

> **Xcode note:** `MyWayWidgetBundle` lists 17 widgets. If the compiler reports
> that `@WidgetBundleBuilder` cannot take that many, split them into two
> `WidgetBundle` structs and combine them, or group with a nested builder — the
> widgets themselves are unchanged.

## Design & i18n

- Premium glassmorphism, blue↔purple gradient, rounded cards, subtle borders.
- Light/Dark handled by `.ultraThinMaterial` + `containerBackground`.
- ar/fr/en chrome via the snapshot `locale`; dynamic text (goal titles, next
  activity, motivation) comes already-localised from the app.
- **Western digits everywhere** (values are plain integers).
- RTL: set the extension's layout direction from `locale` if desired
  (`.environment(\.layoutDirection, locale == "ar" ? .rightToLeft : .leftToRight)`).

## Not done / needs you

- Building, signing, and on-device testing (macOS + Xcode + Apple Developer).
- A **Sleep** widget — add a sleep data source to the app first, then extend the
  snapshot; never show fabricated sleep data.
- No Pomodoro widget (excluded by request).
