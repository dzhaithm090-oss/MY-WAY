/**
 * Publishes the widget snapshot to wherever the native layer can read it.
 *
 * - In the native shell (Capacitor), a `WidgetBridge` plugin writes the JSON
 *   into the shared App Group and reloads the widget timelines.
 * - On the plain web (or before the native plugin exists), it falls back to
 *   localStorage so the snapshot is inspectable and the code path is exercised.
 *
 * This is a single small cached projection — NOT a second database.
 */
import type { WidgetSnapshot } from "./types";

export const WIDGET_SNAPSHOT_KEY = "myway.widget.snapshot";

interface WidgetBridgePlugin {
  setSnapshot(options: { json: string }): Promise<void>;
}

function nativeBridge(): WidgetBridgePlugin | null {
  if (typeof window === "undefined") return null;
  const cap = (window as unknown as { Capacitor?: { Plugins?: Record<string, unknown> } }).Capacitor;
  const plugin = cap?.Plugins?.WidgetBridge as WidgetBridgePlugin | undefined;
  return plugin ?? null;
}

export async function publishWidgetSnapshot(snapshot: WidgetSnapshot): Promise<void> {
  const json = JSON.stringify(snapshot);
  const bridge = nativeBridge();
  if (bridge) {
    try {
      await bridge.setSnapshot({ json });
      return;
    } catch {
      /* fall through to the web cache */
    }
  }
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(WIDGET_SNAPSHOT_KEY, json);
    } catch {
      /* storage may be unavailable (private mode, quota) — non-fatal */
    }
  }
}

/** Reads back the last published snapshot (web fallback), for debugging/tests. */
export function readPublishedSnapshot(): WidgetSnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(WIDGET_SNAPSHOT_KEY);
    return raw ? (JSON.parse(raw) as WidgetSnapshot) : null;
  } catch {
    return null;
  }
}
