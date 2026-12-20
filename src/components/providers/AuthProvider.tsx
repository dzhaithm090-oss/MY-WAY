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
  signOut: () => Promise<void>;
  syncNow: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const SYNC_INTERVAL_MS = 45_000;

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const configured = isSupabaseConfigured;
  const [loading, setLoading] = useState(configured);
  const [session, setSession] = useState<Session | null>(null);
  const [syncState, setSyncState] = useState<SyncState>("idle");
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const running = useRef(false);

  const doSync = useCallback(async () => {
    const supabase = getSupabase();
    const uid = session?.user?.id;
    if (!supabase || !uid) return;
    if (running.current) return;
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setSyncState("offline");
      return;
    }
    running.current = true;
    setSyncState("syncing");
    try {
      await runSync(supabase, uid);
      setSyncState("idle");
      setSyncError(null);
      setLastSyncedAt(Date.now());
    } catch (e: unknown) {
      // Never hide the real cause: capture message + code and log it so it is
      // diagnosable from the UI tooltip and the browser console.
      const err = e as { message?: string; code?: string; hint?: string } | undefined;
      const parts = [err?.message ?? String(e)];
      if (err?.code) parts.push(`[${err.code}]`);
      if (err?.hint) parts.push(`— ${err.hint}`);
      const detail = parts.join(" ");
      setSyncError(detail);
      setSyncState("error");
      console.error("[MY WAY sync]", detail, e);
    } finally {
      running.current = false;
    }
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

  // Sync on login, on reconnect, on focus, and on an interval.
  useEffect(() => {
    if (!session) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- deliberate sync trigger on login/reconnect
    doSync();
    const onOnline = () => doSync();
    const onFocus = () => doSync();
    window.addEventListener("online", onOnline);
    window.addEventListener("focus", onFocus);
    const id = setInterval(doSync, SYNC_INTERVAL_MS);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("focus", onFocus);
      clearInterval(id);
    };
  }, [session, doSync]);

  const signIn = useCallback(async (emailArg: string, password: string) => {
    const supabase = getSupabase();
    if (!supabase) return { error: "not-configured" };
    const { error } = await supabase.auth.signInWithPassword({ email: emailArg.trim(), password });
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
