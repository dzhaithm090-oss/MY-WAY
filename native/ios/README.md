# MY WAY — iOS Widgets (native WidgetKit)

> **Honest status.** These widgets are **not finished**: they are **not yet in
> your iPhone's widget gallery**, and this environment (Windows, no Mac, no
> Xcode, no Apple account) **cannot build, sign, or install** an iOS app — so
> nothing here has been compiled or run on a device. What this folder provides
> is a **complete, ready-to-build kit** plus a **free pipeline** you can run
> with only your **iPhone 12 + a Windows PC + a free Apple ID**. The widgets
> count as done only after you complete that pipeline and see them in the
> gallery showing real data.

## Why nothing appears today

There is **no native MY WAY app** on your iPhone — only the **web/PWA**. A PWA
cannot provide WidgetKit widgets (Apple does not expose WidgetKit to the web).
Widgets can only ship inside a **native app with a Widget Extension**, which
must be compiled on macOS. That app has never been built, so there is nothing
for iOS to list in the gallery.

## The FREE pipeline (no Mac, no paid account)

Your constraints: **iPhone 12, a Windows PC, a free personal Apple ID, no Mac,
no paid Apple Developer Program.** This works within them:

```
GitHub Actions (free macOS runner)        AltServer / AltStore on Windows        iPhone 12
  builds an UNSIGNED .ipa        ───▶      signs it with your FREE Apple ID  ───▶  widget in gallery
  (app + widget extension)                 (re-signs every 7 days)                 reads real data
```

1. **Deploy the web app for free** (Vercel/Netlify free tier) and put its URL in
   `native/ios/capacitor.config.ts` → `server.url`. (The app has a server API
   route, so a pure offline bundle is not used; the native shell loads your
   hosted PWA. IndexedDB still persists inside the WebView.)
2. **Build the IPA in the cloud, for free.** Push this repo, open the **Actions**
   tab, run **"iOS unsigned IPA (MY WAY + widgets)"**, then download the
   `MyWay-unsigned-ipa` artifact. The macOS runner runs `cap add ios`, injects
   the widget extension target, and archives an unsigned `.ipa`.
3. **Install with AltStore (free).** On your Windows PC install **AltServer**,
   connect the iPhone, and use AltStore to install the `.ipa` with your free
   Apple ID. **When asked whether to keep app extensions, choose YES** — else
   the widget is stripped.
4. **Add the widget.** On the iPhone: long-press the Home/Lock Screen → **+** →
   find **MY WAY** → add. Open the app once so it writes the first snapshot.

### Real limitations of the free path (be aware)

- **7-day expiry.** A free Apple ID signature lasts 7 days. **AltServer must
  re-sign weekly** (PC on the same Wi-Fi) or the app + widget stop working.
- **3 active apps** per free Apple ID (AltStore itself counts as one), and **10
  App IDs per week**. The app + its extension use App IDs.
- **App Group is rewritten.** Free signing cannot use `group.com.myway.app`
  directly; AltStore/SideStore rewrite it to a team-unique id and expose it via
  the Info.plist `ALTAppGroups` key. The widget and the bridge **already read
  that key at runtime** (`AppGroup.resolve()`), so real data still flows. If a
  tool strips App Groups entirely (some Sideloadly configs), the widget shows
  its neutral placeholder instead of live data.
- **CI target injection** (`scripts/add_widget_target.rb`) usually needs 1–2
  fixes on the first run — read the Actions log and adjust.
- **Performance**: iOS refreshes widgets on its own budget; data updates when
  the app is opened/focused (the web layer republishes the snapshot then).

### If the 7-day cycle is too much (optional, NOT required)

A paid Apple Developer Program membership removes the 7-day expiry and the app
limits and unlocks TestFlight. It is **not needed** for the free pipeline above;
it is only a convenience. Do not buy it unless you choose to.

## iOS compatibility, refresh, and data

- **Target: iOS 16.0.** iPhone 12 runs iOS 16/17/18, so it qualifies. Home
  Screen widgets need iOS 14+, **Lock Screen (accessory) widgets need iOS 16+** —
  hence the 16.0 target so all families work on your device.
- **Data connection:** the web app (in the shell) builds a snapshot from REAL
  data and calls the `WidgetBridge` plugin → writes JSON into the App Group →
  `WidgetCenter.reloadAllTimelines()`. The extension reads that App Group.
- **Refresh:** on app open/focus (snapshot republished) and on the extension's
  timeline policy (~30 min). No fabricated data; empty data → neutral state.

## Files in this kit

| File | Role |
|------|------|
| `MyWayWidgets/MyWayWidgets.swift` | The WidgetKit extension (all sizes + Lock Screen, glassmorphism, deep links). Reads the App Group via `AppGroup.resolve()` (free-signing safe). |
| `MyWayWidgets/Info.plist` | Extension Info.plist (WidgetKit point + `ALTAppGroups`). |
| `MyWayWidgets/MyWayWidgets.entitlements` | App Group entitlement (extension). |
| `App/App.entitlements` | App Group entitlement (host app). |
| `plugin/WidgetBridgePlugin.swift` / `.m` | Capacitor plugin: writes the snapshot to the App Group + reloads timelines. |
| `plugin/webWidgetBridge.ts` | Optional typed JS registration. |
| `capacitor.config.ts` | Capacitor config (copied to repo root by CI/Mac). |
| `scripts/add_widget_target.rb` | Adds + embeds the extension target non-interactively. |
| `../../.github/workflows/ios-unsigned-ipa.yml` | Free macOS CI that outputs the unsigned `.ipa`. |

## Widgets included

- **Small:** launcher. **Medium:** Daily Progress, My Goals, Habits, Daily
  Tasks, Learning, Weekly Analytics, My Routine, Achievements, Journal, Daily
  Motivation. **Large:** Dashboard, Quick Access, Goals, Learning, Statistics.
  **Lock Screen:** circular, rectangular, inline. (No Sleep — no data source;
  no Pomodoro widget by request.)
> The `MyWayWidgetBundle` lists 17 widgets. If the compiler rejects that many in
> one `@WidgetBundleBuilder`, split it into two bundles — the widgets are
> unchanged.

## Verification checklist — the widgets are "done" only when ALL pass

- [ ] GitHub Action produced an `.ipa` artifact.
- [ ] AltStore installed it on the iPhone 12 (extension kept).
- [ ] MY WAY appears in the Home/Lock Screen **widget gallery**.
- [ ] A placed widget shows your **real** tasks/goals/habits (not placeholders).
- [ ] It updates after you change data and reopen the app.
- [ ] Light + dark, ar/fr both render; digits are Western.
- [ ] (Re-check after ~8 days that AltServer re-signed it.)

Until every box is checked on your device, treat the widgets as **in progress**.
