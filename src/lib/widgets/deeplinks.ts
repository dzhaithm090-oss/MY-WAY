/**
 * Deep-link map for widgets. Each widget's tap target is one of these app
 * routes (they already exist). The native shell registers the `myway://`
 * scheme and opens `host` → the matching in-app path; on the web these are
 * plain internal routes.
 */
export type WidgetSection =
  | "home"
  | "goals"
  | "tasks"
  | "habits"
  | "journal"
  | "routines"
  | "analytics"
  | "german"
  | "dental"
  | "learning"
  | "ai";

/** Section → existing in-app route. */
export const WIDGET_LINKS: Record<WidgetSection, string> = {
  home: "/",
  goals: "/goals",
  tasks: "/planner",
  habits: "/habits",
  journal: "/journal",
  routines: "/schedule",
  analytics: "/achievements",
  german: "/german",
  dental: "/dental-academy",
  learning: "/learning",
  ai: "/ai",
};

export const WIDGET_URL_SCHEME = "myway";

/** The deep-link URL a native widget uses: myway://goals, etc. */
export function widgetDeepLink(section: WidgetSection): string {
  return `${WIDGET_URL_SCHEME}://${section}`;
}

/**
 * Resolve an incoming deep-link URL (myway://goals or /goals?...) to an in-app
 * path. Returns null if it is not a recognised widget link, so the caller can
 * ignore it safely.
 */
export function resolveWidgetPath(url: string): string | null {
  try {
    if (url.startsWith(`${WIDGET_URL_SCHEME}://`)) {
      const host = url.slice(`${WIDGET_URL_SCHEME}://`.length).split(/[/?#]/)[0] as WidgetSection;
      return WIDGET_LINKS[host] ?? null;
    }
  } catch {
    /* ignore malformed urls */
  }
  return null;
}
