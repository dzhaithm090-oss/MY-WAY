/** Collision-resistant id, using the platform UUID when available. */
export function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** ISO timestamp for `createdAt` / `updatedAt`. */
export function nowIso(): string {
  return new Date().toISOString();
}
