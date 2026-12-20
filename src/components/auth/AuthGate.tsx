"use client";

import { MyWayIcon } from "@/components/brand/Logo";
import { useAuth } from "@/components/providers/AuthProvider";
import { LoginScreen } from "./LoginScreen";

/**
 * Gates the app behind the single personal account WHEN Supabase is configured.
 * When it is not configured, the app runs exactly as before (local-only, no
 * login) so existing behavior and data are never disrupted.
 */
export function AuthGate({ children }: { children: React.ReactNode }) {
  const { configured, loading, session } = useAuth();

  if (!configured) return <>{children}</>;

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background">
        <MyWayIcon className="size-14 animate-pulse" />
      </div>
    );
  }

  if (!session) return <LoginScreen />;

  return <>{children}</>;
}
