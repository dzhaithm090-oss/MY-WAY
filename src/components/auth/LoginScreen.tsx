"use client";

import { useState } from "react";
import { MyWayIcon, MyWayWordmark, MY_WAY_TAGLINE } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { useAuth } from "@/components/providers/AuthProvider";

/** Single-user login. No public sign-up / registration link by design. */
export function LoginScreen() {
  const t = useTranslation();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(false);
    const { error: err } = await signIn(email, password);
    if (err) {
      setError(true);
      setBusy(false);
    }
    // On success the auth listener swaps this screen for the app.
  };

  const input =
    "h-11 w-full rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-background p-6">
      <div className="flex flex-col items-center gap-3">
        <MyWayIcon className="size-16" />
        <MyWayWordmark className="text-2xl text-foreground" />
        <span className="text-xs font-medium tracking-[0.12em] text-muted-foreground">{MY_WAY_TAGLINE}</span>
      </div>

      <form onSubmit={submit} className="w-full max-w-sm space-y-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div>
          <h1 className="text-lg font-semibold">{t.auth.title}</h1>
          <p className="text-xs text-muted-foreground">{t.auth.subtitle}</p>
        </div>
        <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
          {t.auth.email}
          <input
            type="email"
            autoComplete="username"
            inputMode="email"
            className={input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
          {t.auth.password}
          <input
            type="password"
            autoComplete="current-password"
            className={input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error && <p className="text-xs text-rose-600 dark:text-rose-400">{t.auth.error}</p>}
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? t.auth.signingIn : t.auth.signIn}
        </Button>
        <p className="pt-1 text-center text-[11px] leading-relaxed text-muted-foreground">{t.auth.privateNote}</p>
      </form>
    </div>
  );
}
