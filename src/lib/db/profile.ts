/**
 * Local profile identity (pre-auth).
 *
 * Until S2 introduces Supabase/Auth there is no real user account, so
 * per-device personal data (e.g. lesson materials) is keyed by a stable local
 * profile id kept in localStorage. In S2 this is the single place to swap for
 * the authenticated user id, and existing local data can be re-keyed to it.
 */

import { newId } from "./ids";

export const LOCAL_PROFILE_KEY = "mavie.profile.id";

/** Fallback id on the server / when storage is unavailable. */
export const DEFAULT_PROFILE_ID = "local";

/**
 * The current local profile id. Generates and persists one on first use in the
 * browser; returns the SSR-safe default when there is no localStorage.
 */
export function localProfileId(): string {
  if (typeof window === "undefined" || !window.localStorage) return DEFAULT_PROFILE_ID;
  try {
    let id = window.localStorage.getItem(LOCAL_PROFILE_KEY);
    if (!id) {
      id = newId();
      window.localStorage.setItem(LOCAL_PROFILE_KEY, id);
    }
    return id;
  } catch {
    return DEFAULT_PROFILE_ID;
  }
}
