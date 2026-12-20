"use client";

import { useEffect, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { ShieldCheck, Cloud, CloudOff, RefreshCw, Wifi, WifiOff, LogOut, DatabaseZap, Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useAuth } from "@/components/providers/AuthProvider";
import { useTranslation } from "@/components/providers/LanguageProvider";
import { pendingMutationCount } from "@/lib/db/outbox";
import { checkDataIntegrity, type IntegrityReport } from "@/lib/db/integrity";
import { ChangePassword } from "./ChangePassword";
import { cn } from "@/lib/utils";

function useOnline(): boolean {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const read = () => setOnline(typeof navigator === "undefined" ? true : navigator.onLine);
    read();
    window.addEventListener("online", read);
    window.addEventListener("offline", read);
    return () => {
      window.removeEventListener("online", read);
      window.removeEventListener("offline", read);
    };
  }, []);
  return online;
}

const fmt = (t: string, n: number) => t.replace("{n}", String(n));

export function SecurityBackup() {
  const t = useTranslation();
  const s = t.security;
  const { configured, email, syncState, lastSyncedAt, syncNow, signOutOthers } = useAuth();
  const online = useOnline();
  const pending = useLiveQuery(() => pendingMutationCount(), []);
  const [report, setReport] = useState<IntegrityReport | null>(null);
  const [checking, setChecking] = useState(false);
  const [othersMsg, setOthersMsg] = useState<string | null>(null);

  if (!configured) return null;

  const syncLabel =
    syncState === "syncing" ? t.auth.syncing : syncState === "offline" ? t.auth.offline : syncState === "error" ? t.auth.syncError : t.auth.synced;
  const lastSync = lastSyncedAt ? new Date(lastSyncedAt).toLocaleString("en-GB") : s.never;

  const runCheck = async () => {
    setChecking(true);
    setReport(await checkDataIntegrity());
    setChecking(false);
  };

  const doSignOutOthers = async () => {
    setOthersMsg(null);
    const { error } = await signOutOthers();
    setOthersMsg(error ?? s.signedOutOthers);
  };

  return (
    <Card className="p-6">
      <SectionHeader title={s.title} />

      {/* Change password (existing secure flow) */}
      <ChangePassword />

      {/* Account security */}
      <div className="mt-5 space-y-2 border-t border-border pt-5">
        <p className="flex items-center gap-2 text-sm font-medium"><ShieldCheck className="size-4" strokeWidth={2} />{s.accountSecurity}</p>
        {email && <Row label={s.signedInAs} value={email} />}
        <Row label={s.connection} value={online ? s.online : s.offline} icon={online ? <Wifi className="size-4 text-emerald-500" /> : <WifiOff className="size-4 text-muted-foreground" />} />
        <Button variant="outline" size="sm" onClick={() => void doSignOutOthers()} className="mt-1 gap-1.5">
          <LogOut className="size-4" strokeWidth={2} />{s.signOutOthers}
        </Button>
        {othersMsg && <p className="text-xs text-muted-foreground">{othersMsg}</p>}
      </div>

      {/* Cloud backup */}
      <div className="mt-5 space-y-2 border-t border-border pt-5">
        <p className="flex items-center gap-2 text-sm font-medium">{online ? <Cloud className="size-4" strokeWidth={2} /> : <CloudOff className="size-4" strokeWidth={2} />}{s.cloudBackup}</p>
        <Row label="Supabase" value={s.connected} />
        <Row label={s.lastSync} value={lastSync} />
        <Row label={s.storageSync} value={syncLabel} />
        {typeof pending === "number" && <Row label={s.storageSync} value={fmt(s.pendingItems, pending)} />}
        <Button variant="outline" size="sm" onClick={() => syncNow()} className="mt-1 gap-1.5">
          <RefreshCw className={cn("size-4", syncState === "syncing" && "animate-spin")} strokeWidth={2} />{s.syncNow}
        </Button>
        <p className="text-xs text-muted-foreground">{s.backupNote}</p>
      </div>

      {/* Data integrity */}
      <div className="mt-5 space-y-2 border-t border-border pt-5">
        <p className="flex items-center gap-2 text-sm font-medium"><DatabaseZap className="size-4" strokeWidth={2} />{s.dataIntegrity}</p>
        <Button variant="outline" size="sm" onClick={() => void runCheck()} disabled={checking} className="gap-1.5">
          <DatabaseZap className="size-4" strokeWidth={2} />{checking ? s.checking : s.runCheck}
        </Button>
        {report && (
          <div className="space-y-1 text-sm">
            <p className="text-muted-foreground">{fmt(s.recordsChecked, report.totalRecords)} · {fmt(s.pendingItems, report.pending)}</p>
            {report.issues.length === 0 ? (
              <p className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400"><Check className="size-4" strokeWidth={2} />{s.noIssues}</p>
            ) : (
              <p className="text-amber-600 dark:text-amber-400">{fmt(s.issuesFound, report.issues.reduce((n, i) => n + i.count, 0))}</p>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}

function Row({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="flex min-w-0 items-center gap-1.5 truncate font-medium">{icon}{value}</span>
    </div>
  );
}
