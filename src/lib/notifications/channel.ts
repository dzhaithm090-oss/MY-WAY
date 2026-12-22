/**
 * The single, centralized delivery channel for system notifications.
 *
 * - **Native shell (Capacitor)**: uses `@capacitor/local-notifications`, which
 *   schedules REAL iOS/Android local notifications that fire even when the app
 *   is closed or backgrounded. This is the path that actually works on iPhone.
 * - **Web**: uses the Notification API via the service worker when the page is
 *   open (best-effort, in-session). Browsers — iOS Safari in particular — do
 *   NOT fire scheduled local notifications while the PWA is closed, so the web
 *   path is a fallback, not a substitute for the native build.
 *
 * Every other part of the app schedules through here; nothing talks to the OS
 * directly. The channel owns only the ids it schedules, so it never cancels
 * notifications created elsewhere.
 */
import type { SystemNotification, PermissionState, NotifChannelName } from "./types";

const OWNED_KEY = "mavie.notif.owned"; // string[] of our notification ids
const WEB_KEY = "mavie.notif.web"; // web: { [id]: SystemNotification }
const FIRED_KEY = "mavie.notif.fired"; // web: { [id]: dayKey | "1" } de-dupe

/* -------------------------------- native -------------------------------- */

interface NativeSchedule {
  at?: Date;
  repeats?: boolean;
  on?: { hour: number; minute: number };
}
interface NativeNotif {
  id: number;
  title: string;
  body: string;
  schedule?: NativeSchedule;
  extra?: Record<string, unknown>;
}
interface LocalNotificationsPlugin {
  checkPermissions(): Promise<{ display: string }>;
  requestPermissions(): Promise<{ display: string }>;
  schedule(options: { notifications: NativeNotif[] }): Promise<void>;
  cancel(options: { notifications: { id: number }[] }): Promise<void>;
}

function nativePlugin(): LocalNotificationsPlugin | null {
  if (typeof window === "undefined") return null;
  const cap = (window as unknown as { Capacitor?: { Plugins?: Record<string, unknown> } }).Capacitor;
  return (cap?.Plugins?.LocalNotifications as LocalNotificationsPlugin | undefined) ?? null;
}

function webSupported(): boolean {
  return typeof window !== "undefined" && "Notification" in window;
}

export function channelName(): NotifChannelName {
  if (nativePlugin()) return "native";
  if (webSupported()) return "web";
  return "none";
}

/* ------------------------------ small utils ----------------------------- */

/** Stable positive 31-bit int id for the native plugin. */
function numericId(id: string): number {
  let h = 5381;
  for (let i = 0; i < id.length; i++) h = ((h << 5) + h + id.charCodeAt(i)) | 0;
  return (Math.abs(h) % 2_000_000_000) + 1;
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota/unavailable */
  }
}

const dayKey = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/* ----------------------------- permissions ------------------------------ */

function mapDisplay(display: string): PermissionState {
  if (display === "granted") return "granted";
  if (display === "denied") return "denied";
  return "default";
}

export async function getPermission(): Promise<PermissionState> {
  const native = nativePlugin();
  if (native) {
    try {
      return mapDisplay((await native.checkPermissions()).display);
    } catch {
      return "default";
    }
  }
  if (webSupported()) return Notification.permission as PermissionState;
  return "unsupported";
}

export async function requestPermission(): Promise<PermissionState> {
  const native = nativePlugin();
  if (native) {
    try {
      return mapDisplay((await native.requestPermissions()).display);
    } catch {
      return "denied";
    }
  }
  if (webSupported()) {
    try {
      return (await Notification.requestPermission()) as PermissionState;
    } catch {
      return "denied";
    }
  }
  return "unsupported";
}

/* ------------------------------ scheduling ------------------------------ */

function toNative(n: SystemNotification): NativeNotif {
  const d = new Date(n.at);
  const schedule: NativeSchedule = n.repeatDaily
    ? { on: { hour: d.getHours(), minute: d.getMinutes() }, repeats: true }
    : { at: d };
  return { id: numericId(n.id), title: n.title, body: n.body, schedule, extra: { href: n.href ?? "/" } };
}

async function nativeCancelIds(ids: string[]): Promise<void> {
  const native = nativePlugin();
  if (!native || ids.length === 0) return;
  try {
    await native.cancel({ notifications: ids.map((id) => ({ id: numericId(id) })) });
  } catch {
    /* ignore */
  }
}

/**
 * One-shot timer notifications (Pomodoro phase end, Fitness rest end) are added
 * via scheduleOne and tracked independently of the data-driven schedule, so a
 * rebuild (scheduleAll) must never cancel them. Their ids carry these prefixes.
 */
function isOneShotTimerId(id: string): boolean {
  return id.startsWith("focus-") || id.startsWith("timer-");
}

/**
 * Replace the full set of recurring/data-driven notifications. Cancels the
 * ones we previously owned and schedules the new list. One-shot timer
 * notifications added via scheduleOne are preserved (tracked separately).
 */
export async function scheduleAll(list: SystemNotification[]): Promise<void> {
  const native = nativePlugin();
  const owned = read<string[]>(OWNED_KEY, []);
  const newIds = list.map((n) => n.id);

  if (native) {
    // Cancel previously-owned data-driven ids that are not in the new set.
    const stale = owned.filter((id) => !newIds.includes(id) && !isOneShotTimerId(id));
    await nativeCancelIds(stale);
    if (list.length) {
      try {
        await native.schedule({ notifications: list.map(toNative) });
      } catch {
        /* ignore */
      }
    }
    const timerOwned = owned.filter(isOneShotTimerId);
    write(OWNED_KEY, [...new Set([...timerOwned, ...newIds])]);
    return;
  }

  // Web: persist the set; tick() fires due ones while the page is open.
  const store = read<Record<string, SystemNotification>>(WEB_KEY, {});
  // Drop previous data-driven entries, keep one-shot timer notifications.
  const kept: Record<string, SystemNotification> = {};
  for (const [id, n] of Object.entries(store)) if (isOneShotTimerId(id)) kept[id] = n;
  for (const n of list) kept[n.id] = n;
  write(WEB_KEY, kept);
  write(OWNED_KEY, [...new Set([...Object.keys(kept)])]);
}

/** Schedule a single one-shot (used by the Pomodoro timer for phase end). */
export async function scheduleOne(n: SystemNotification): Promise<void> {
  const native = nativePlugin();
  const owned = read<string[]>(OWNED_KEY, []);
  write(OWNED_KEY, [...new Set([...owned, n.id])]);
  if (native) {
    try {
      await native.schedule({ notifications: [toNative(n)] });
    } catch {
      /* ignore */
    }
    return;
  }
  const store = read<Record<string, SystemNotification>>(WEB_KEY, {});
  store[n.id] = n;
  write(WEB_KEY, store);
  // A fresh schedule should be allowed to fire again.
  const fired = read<Record<string, string>>(FIRED_KEY, {});
  delete fired[n.id];
  write(FIRED_KEY, fired);
}

export async function cancelOne(id: string): Promise<void> {
  await nativeCancelIds([id]);
  const owned = read<string[]>(OWNED_KEY, []).filter((x) => x !== id);
  write(OWNED_KEY, owned);
  const store = read<Record<string, SystemNotification>>(WEB_KEY, {});
  delete store[id];
  write(WEB_KEY, store);
}

export async function cancelAll(): Promise<void> {
  const owned = read<string[]>(OWNED_KEY, []);
  await nativeCancelIds(owned);
  write(OWNED_KEY, []);
  write(WEB_KEY, {});
}

/* --------------------------- web firing (open) -------------------------- */

async function showWeb(n: SystemNotification): Promise<void> {
  if (!webSupported() || Notification.permission !== "granted") return;
  const options: NotificationOptions = { body: n.body, tag: n.id, data: { href: n.href ?? "/" } };
  try {
    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(n.title, options);
      return;
    }
  } catch {
    /* fall through to the page-level Notification */
  }
  try {
    new Notification(n.title, options);
  } catch {
    /* ignore */
  }
}

/**
 * Web fallback: fire any scheduled notification whose moment has arrived while
 * the page is open. No-op in the native shell (the OS fires those). Returns the
 * count fired. Called on an interval and on visibility by NotificationSync.
 */
export async function tick(now: number = Date.now()): Promise<number> {
  if (nativePlugin() || !webSupported()) return 0;
  const store = read<Record<string, SystemNotification>>(WEB_KEY, {});
  const fired = read<Record<string, string>>(FIRED_KEY, {});
  let count = 0;

  for (const n of Object.values(store)) {
    if (n.repeatDaily) {
      const at = new Date(n.at);
      const trigger = new Date(now);
      trigger.setHours(at.getHours(), at.getMinutes(), 0, 0);
      const t = trigger.getTime();
      if (now >= t && now - t < 3_600_000 && fired[n.id] !== dayKey(now)) {
        await showWeb(n);
        fired[n.id] = dayKey(now);
        count++;
      }
    } else {
      // One-shot: fire once, within 6h of its time (avoids load-time spam of old items).
      if (now >= n.at && now - n.at < 21_600_000 && fired[n.id] !== "1") {
        await showWeb(n);
        fired[n.id] = "1";
        count++;
      }
    }
  }
  if (count) write(FIRED_KEY, fired);
  return count;
}

/** Fire an immediate notification (test button / instant alerts). */
export async function notifyNow(input: { title: string; body: string; href?: string }): Promise<void> {
  const native = nativePlugin();
  if (native) {
    try {
      await native.schedule({
        notifications: [{ id: numericId("now-" + Date.now()), title: input.title, body: input.body, schedule: { at: new Date(Date.now() + 1000) }, extra: { href: input.href ?? "/" } }],
      });
    } catch {
      /* ignore */
    }
    return;
  }
  await showWeb({ id: "now-" + Date.now(), scope: "goals", title: input.title, body: input.body, at: Date.now(), href: input.href });
}
