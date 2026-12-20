"use client";

import { useState } from "react";
import { KeyRound, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { useAuth } from "@/components/providers/AuthProvider";

const MIN_LEN = 8;
const inputCls =
  "h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";

/**
 * Secure password change. Re-verifies the current password, then delegates the
 * update to Supabase Auth (which hashes and stores it). The app never stores
 * the password itself — no DB row, no localStorage.
 */
export function ChangePassword() {
  const t = useTranslation();
  const { changePassword } = useAuth();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setOk(false);
    if (next.length < MIN_LEN) return setError(t.auth.passwordTooShort);
    if (next !== confirm) return setError(t.auth.passwordMismatch);
    setBusy(true);
    const { error: err } = await changePassword(current, next);
    setBusy(false);
    if (err) {
      setError(err);
      return;
    }
    setOk(true);
    setCurrent("");
    setNext("");
    setConfirm("");
  };

  return (
    <form onSubmit={submit} className="mt-5 space-y-3 border-t border-border pt-5">
      <p className="flex items-center gap-2 text-sm font-medium">
        <KeyRound className="size-4" strokeWidth={2} />
        {t.auth.changePassword}
      </p>
      <input
        type="password"
        value={current}
        onChange={(e) => setCurrent(e.target.value)}
        placeholder={t.auth.currentPassword}
        aria-label={t.auth.currentPassword}
        autoComplete="current-password"
        required
        className={inputCls}
      />
      <input
        type="password"
        value={next}
        onChange={(e) => setNext(e.target.value)}
        placeholder={t.auth.newPassword}
        aria-label={t.auth.newPassword}
        autoComplete="new-password"
        required
        className={inputCls}
      />
      <input
        type="password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        placeholder={t.auth.confirmPassword}
        aria-label={t.auth.confirmPassword}
        autoComplete="new-password"
        required
        className={inputCls}
      />
      <p className="text-xs text-muted-foreground">{t.auth.passwordRequirements}</p>
      {error && <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-600 dark:text-rose-400">{error}</p>}
      {ok && (
        <p className="flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-2.5 text-xs text-emerald-600 dark:text-emerald-400">
          <Check className="size-3.5" strokeWidth={2} />
          {t.auth.passwordChanged}
        </p>
      )}
      <Button type="submit" variant="outline" disabled={busy || !current || !next || !confirm}>
        {busy ? t.auth.changing : t.auth.changePassword}
      </Button>
    </form>
  );
}
