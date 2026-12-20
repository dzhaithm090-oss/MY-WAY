"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Browser Supabase client for MY WAY.
 *
 * Uses ONLY the public anon key (safe to ship — it is protected by Row-Level
 * Security). The service-role key is NEVER referenced here or anywhere in the
 * frontend. If the env vars are not set, this is `null` and the whole app stays
 * in its original local-only mode (no auth, no sync) — nothing breaks.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
// Accept either the legacy anon-key name or the newer publishable-key name.
// Both are PUBLIC keys protected by RLS; neither is a secret.
const anonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    client = createClient(url!, anonKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
  }
  return client;
}

/** The single table that stores every module's rows, keyed by (entity, id). */
export const RECORDS_TABLE = "records";
