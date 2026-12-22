# MY WAY — Real system notifications on iPhone

> **Honest status.** The web app now has a complete, centralized notification
> system (permission flow, scheduling from real data, per-section toggles,
> reminder times, Pomodoro phase-end). On the plain web it can only fire
> notifications **while the page is open** — iOS Safari does **not** deliver
> scheduled local notifications when a PWA is closed. To get **real iOS
> notifications that fire when the app is closed or backgrounded**, the app must
> run in the native Capacitor shell with `@capacitor/local-notifications`. That
> part is **NOT built or tested here** (needs macOS + Xcode + Apple Developer).

## How the layers fit

```
UI (settings, bell)                     → toggles + reminder times (localStorage)
src/lib/notifications/scheduler.ts      → REAL data → list of notifications (pure, tested)
src/lib/notifications/channel.ts        → ONE delivery channel:
      ├─ native: window.Capacitor.Plugins.LocalNotifications  (fires when closed ✅)
      └─ web:    Notification API via service worker          (only while open)
src/components/notifications/NotificationSync.tsx  → rebuilds & schedules on focus/visibility
FocusProvider                            → schedules Pomodoro phase-end via the same channel
```

The channel auto-detects the native plugin at runtime. No app code changes are
needed to switch from web to native — just install the plugin in the shell.

## Build steps (macOS + Xcode)

1. **Capacitor shell** — same project as the widgets (see `../README.md`):
   ```bash
   npm i @capacitor/core @capacitor/app @capacitor/local-notifications
   npx cap sync ios
   ```
2. **iOS permission string** — none required for local notifications, but the
   permission prompt is shown by `LocalNotifications.requestPermissions()`,
   which the app already calls from the Settings screen ("Activer les
   notifications"). iOS shows the system allow/deny dialog.
3. **Deep-link on tap** — route a tapped notification to the right section:
   ```ts
   import { LocalNotifications } from "@capacitor/local-notifications";
   import { resolveWidgetPath } from "@/lib/widgets/deeplinks"; // or read extra.href directly
   LocalNotifications.addListener("localNotificationActionPerformed", (e) => {
     const href = (e.notification.extra as { href?: string })?.href;
     if (href) router.push(href);
   });
   ```
   (The channel already stores `extra.href` on every scheduled notification.)
4. **Run & test on a device** — long reminders, Pomodoro end with the app in the
   background, daily repeats, and permission denial. Verify they appear in the
   iOS Notification Center, not just in the app.

## What is scheduled (all from REAL data / user settings)

| Section | Trigger | Source |
|---------|---------|--------|
| Routines | activity start − `reminderMinutes` | `scheduleActivities` (existing `reminderEnabled`/`reminderMinutes`) |
| Goals | deadline day at chosen hour (≤7 days out) | active goals with a `deadline` |
| Habits | daily at chosen time | reminder time setting |
| Sleep | daily at bedtime | reminder time setting (no sleep data is invented) |
| Journal | daily at chosen time | reminder time setting |
| German / Dental study | daily at chosen time | reminder time setting |
| Focus (Pomodoro) | at phase end | the live timer |

Every section is gated by its toggle **and** the global toggle **and** OS
permission. Nothing fires if permission is not granted.

## Web vs native (be clear with users)

- **Web / installed PWA**: notifications show only while the app/tab is open
  (desktop & Android can show them from the service worker; iOS Safari is the
  most limited). This is a genuine fallback, not "iPhone notifications".
- **Native shell**: real scheduled notifications, delivered by iOS even when the
  app is closed. This is the only configuration in which it is accurate to say
  "notifications work on iPhone."
