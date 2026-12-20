import type { AssistantContext } from "./types";

/**
 * Derive a default module key from the current route, so the assistant always
 * has *some* context on every page even before a module registers richer data.
 */
export function routeModuleFromPath(pathname: string): string {
  if (!pathname || pathname === "/") return "dashboard";
  const seg = pathname.split("/").filter(Boolean)[0];
  return seg || "dashboard";
}

/**
 * The active context is whatever a module explicitly registered, falling back
 * to a route-derived module. Pure and testable (no React).
 */
export function resolveContext(
  registered: AssistantContext | null,
  routeModule: string,
): AssistantContext {
  return registered ?? { module: routeModule };
}
