"use client";

import { useState } from "react";
import { Check, GraduationCap, LogOut, User } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Avatar } from "@/components/ui/Avatar";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { useUserProfile } from "@/components/providers/UserProfileProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import { SyncStatus } from "@/components/sync/SyncStatus";
import { SecurityBackup } from "./SecurityBackup";
import { NotificationsSettings } from "./NotificationsSettings";

export function SettingsView() {
  const t = useTranslation();
  const { name, setName, role, setRole } = useUserProfile();
  const { configured, email, signOut, syncError } = useAuth();

  // Shown role: the user's custom value, or the localized default when unset.
  const currentRole = role || t.user.role;

  const [draft, setDraft] = useState(name);
  const [roleDraft, setRoleDraft] = useState(currentRole);
  const [justSaved, setJustSaved] = useState(false);

  // Keep the fields in sync if the stored values load/change after mount (or the
  // locale changes the default), using React's "adjust state during render"
  // pattern (no effect needed).
  const [syncedName, setSyncedName] = useState(name);
  if (syncedName !== name) {
    setSyncedName(name);
    setDraft(name);
  }
  const [syncedRole, setSyncedRole] = useState(currentRole);
  if (syncedRole !== currentRole) {
    setSyncedRole(currentRole);
    setRoleDraft(currentRole);
  }

  const nameDirty = draft.trim() !== name && draft.trim().length > 0;
  const roleDirty = roleDraft.trim() !== currentRole && roleDraft.trim().length > 0;
  const dirty = nameDirty || roleDirty;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameDirty) setName(draft);
    if (roleDirty) setRole(roleDraft);
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 2000);
  };

  return (
    <Container className="max-w-2xl space-y-6 py-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {t.settings.title}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.settings.subtitle}</p>
      </div>

      <Card className="p-6">
        <SectionHeader
          title={t.settings.profile}
          subtitle={t.settings.profileHint}
        />

        <div className="mt-5 flex items-center gap-4">
          <Avatar name={draft || name} className="size-14 text-lg" />
          <div className="min-w-0">
            <p className="truncate font-medium">{name}</p>
            <p className="truncate text-sm text-muted-foreground">
              {currentRole}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="profile-name" className="text-sm font-medium">
              {t.settings.nameLabel}
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-muted-foreground" />
              <input
                id="profile-name"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t.settings.namePlaceholder}
                autoComplete="name"
                className="h-11 w-full rounded-lg border border-border bg-background ps-9 pe-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="profile-role" className="text-sm font-medium">
              {t.settings.roleLabel}
            </label>
            <div className="relative">
              <GraduationCap className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-muted-foreground" />
              <input
                id="profile-role"
                value={roleDraft}
                onChange={(e) => setRoleDraft(e.target.value)}
                placeholder={t.user.role}
                className="h-11 w-full rounded-lg border border-border bg-background ps-9 pe-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <Button type="submit" disabled={!dirty}>
              {t.settings.save}
            </Button>
            {justSaved && (
              <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                <Check className="size-4" strokeWidth={2.5} />
                {t.settings.saved}
              </span>
            )}
          </div>
        </form>
      </Card>

      {configured && (
        <Card className="p-6">
          <SectionHeader title={t.auth.title} subtitle={t.auth.privateNote} />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              {email && <p className="truncate text-sm font-medium">{email}</p>}
              <SyncStatus className="mt-1 ps-0" />
            </div>
            <Button variant="outline" onClick={() => signOut()}>
              <LogOut className="size-4" /> {t.auth.signOut}
            </Button>
          </div>
          {syncError && (
            <p className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs break-words text-amber-700 dark:text-amber-300">
              {syncError}
            </p>
          )}
        </Card>
      )}

      <NotificationsSettings />

      <SecurityBackup />
    </Container>
  );
}
