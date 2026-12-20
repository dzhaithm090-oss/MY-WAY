"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase/client";
import { runSync } from "@/lib/sync/syncEngine";

export type SyncState = "idle" | "syncing" | "offline" | "error";

interface AuthContextValue {
  configured: boolean;
  loading: boolean;
  session: Session | null;
  email: string | null;
  syncState: SyncState;
  syncError: string | null;
  lastSyncedAt: number | null;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ error: string | null }>;
  signOutOthers: () => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  syncNow: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Normal cadence between successful syncs. On repeated failures the delay backs
// off geometrically up to SYNC_MAX_BACKOFF_MS, then resets on the next success
// or on an online/focus event — so transient outages recover automatically
// without hammering the server.
const SYNC_INTERVAL_MS = 45_000;
const SYNC_MAX_BACKOFF_MS = 8 * 60_000;

/** True for errors that mean the session is gone and the user must sign in. */
function isAuthExpiry(err: { message?: string; code?: string; status?: number } | undefined): boolean {
  if (!err) return false;
  if (err.status === 401 || err.code === "401" || err.code === "PGRST301") return true;
  const m = (err.message ?? "").toLowerCase();
  return m.includes("jwt") || m.includes("expired") || m.includes("not authenticated") || m.includes("invalid token");
}

interface WebLockNavigator {
  locks?: { request: (name: string, opts: { ifAvailable?: boolean }, cb: (lock: unknown) => Promise<void>) => Promise<void> };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const configured = isSupabaseConfigured;
  const [loading, setLoading] = useState(configured);
  const [session, setSession] = useState<Session | null>(null);
  const [syncState, setSyncState] = useState<SyncState>("idle");
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const running = useRef(false);

  // Returns true when the cycle succeeded or was safely skipped (so the caller
  // keeps the normal cadence), false when it errored (so the caller backs off).
  const doSync = useCallback(async (): Promise<boolean> => {
    const supabase = getSupabase();
    const uid = session?.user?.id;
    if (!supabase || !uid) return true;
    if (running.current) return true; // already syncing in THIS tab
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setSyncState("offline");
      return true; // not a failure — an "online" event will retry
    }

    running.current = true;
    setSyncState("syncing");
    let ok = true;
    let ran = false;

    const cycle = async () => {
      ran = true;
      try {
        await runSync(supabase, uid);
        setSyncState("idle");
        setSyncError(null);
        setLastSyncedAt(Date.now());
      } catch (e: unknown) {
        ok = false;
        // Never hide the real cause: capture message + code and log it so it is
        // diagnosable from the UI tooltip and the browser console.
        const err = e as { message?: string; code?: string; hint?: string; status?: number } | undefined;
        const parts = [err?.message ?? String(e)];
        if (err?.code) parts.push(`[${err.code}]`);
        if (err?.hint) parts.push(`— ${err.hint}`);
        const detail = isAuthExpiry(err) ? `Session expired — please sign in again. (${parts.join(" ")})` : parts.join(" ");
        setSyncError(detail);
        setSyncState("error");
        console.error("[MY WAY sync]", detail, e);
      }
    };

    try {
      // Cross-tab mutual exclusion: when several tabs are open they share one
      // IndexedDB, so only one may sync at a time. `ifAvailable` means a tab that
      // cannot get the lock skips this round instead of queueing/duplicating work.
      const locks = (typeof navigator !== "undefined" ? (navigator as WebLockNavigator).locks : undefined);
      if (locks?.request) {
        await locks.request("myway-sync", { ifAvailable: true }, async (lock) => {
          if (!lock) return; // another tab holds the lock — let it do the work
          await cycle();
        });
        if (!ran) setSyncState("idle"); // skipped because another tab is syncing
      } else {
        await cycle();
      }
    } finally {
      running.current = false;
    }
    return ok;
  }, [session]);

  // Resolve the current session and subscribe to auth changes.
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      setLoading(false);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  // Sync on login, on reconnect, on focus, and on a self-scheduling timer whose
  // delay backs off on failure and resets on success or a user signal.
  useEffect(() => {
    if (!session) return;
    let cancelled = false;
    let delay = SYNC_INTERVAL_MS;
    let timer: ReturnType<typeof setTimeout>;

    const loop = async () => {
      const ok = await doSync();
      if (cancelled) return;
      delay = ok ? SYNC_INTERVAL_MS : Math.min(delay * 2, SYNC_MAX_BACKOFF_MS);
      timer = setTimeout(loop, delay);
    };

    // Kick the first run off the effect body (via a 0ms timer) so no state is
    // set synchronously during render, then let the loop reschedule itself.
    timer = setTimeout(loop, 0);

    // A user signal (reconnect/focus) resets the backoff and syncs immediately.
    const kick = () => {
      if (cancelled) return;
      delay = SYNC_INTERVAL_MS;
      clearTimeout(timer);
      timer = setTimeout(loop, 0);
    };
    window.addEventListener("online", kick);
    window.addEventListener("focus", kick);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      window.removeEventListener("online", kick);
      window.removeEventListener("focus", kick);
    };
  }, [session, doSync]);

  const signIn = useCallback(async (emailArg: string, password: string) => {
    const supabase = getSupabase();
    if (!supabase) return { error: "not-configured" };
    const { error } = await supabase.auth.signInWithPassword({ email: emailArg.trim(), password });
    return { error: error ? error.message : null };
  }, []);

  const changePassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      const supabase = getSupabase();
      if (!supabase) return { error: "not-configured" };
      const emailAddr = session?.user?.email;
      if (!emailAddr) return { error: "not-authenticated" };
      // Re-verify the current password before allowing a change (defense against
      // an unattended open session). Supabase Auth owns the password hashing and
      // update — it is never stored by this app.
      const { error: reauthError } = await supabase.auth.signInWithPassword({ email: emailAddr, password: currentPassword });
      if (reauthError) return { error: reauthError.message };
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      return { error: error ? error.message : null };
    },
    [session],
  );

  // Revoke OTHER devices' sessions while keeping this one signed in. Supabase's
  // `scope: "others"` does exactly this; the local session/token is untouched.
  const signOutOthers = useCallback(async () => {
    const supabase = getSupabase();
    if (!supabase) return { error: "not-configured" };
    const { error } = await supabase.auth.signOut({ scope: "others" });
    return { error: error ? error.message : null };
  }, []);

  const signOut = useCallback(async () => {
    const supabase = getSupabase();
    if (!supabase) return;
    await supabase.auth.signOut();
  }, []);

  const value: AuthContextValue = {
    configured,
    loading,
    session,
    email: session?.user?.email ?? null,
    syncState,
    syncError,
    lastSyncedAt,
    signIn,
    changePassword,
    signOutOthers,
    signOut,
    syncNow: doSync,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
