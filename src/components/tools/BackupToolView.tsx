"use client";

import { useState } from "react";
import Dexie from "dexie";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { db } from "@/lib/db/database";
import {
  exportBackup,
  verifyBackupShape,
  verifyRestorable,
  restoreBackup,
  snapshotLocalStorage,
  type AcademyBackup,
} from "@/lib/learning/backup";

/** Build a throwaway Dexie db (primary key `id`) for the restore dry-run. */
function makeTempDb(names: string[]): Dexie {
  const temp = new Dexie(`mavie_restore_check_${Date.now()}`);
  temp.version(1).stores(Object.fromEntries(names.map((n) => [n, "id"])));
  return temp;
}

const L = {
  ar: {
    title: "النسخ الاحتياطي والاستعادة",
    intro:
      "أداة معزولة لحفظ نسخة كاملة من بياناتك المحلية (كل جداول IndexedDB ومفاتيح mavie.* في localStorage)، والتحقق من إمكانية قراءتها واستعادتها. لا تعدّل هذه الأداة بياناتك أثناء التنزيل أو التحقق.",
    download: "تنزيل نسخة احتياطية",
    verify: "التحقق من نسخة (اختر ملفاً)",
    restore: "استعادة من نسخة (اختر ملفاً)",
    working: "جارٍ العمل…",
    rows: "سجلّ",
    keys: "مفتاح",
    verifyOk: "النسخة سليمة وقابلة للاستعادة ✅",
    verifyFail: "فشل التحقق:",
    restoreConfirm1: "سيعيد هذا كتابة السجلات من الملف فوق البيانات الحالية بالمعرّف نفسه. متابعة؟",
    restoreConfirm2: "تأكيد أخير: هل أنت متأكد من الاستعادة الآن؟",
    restoreDone: "تمت الاستعادة.",
    restoreCancelled: "أُلغيت الاستعادة.",
    badFile: "تعذّرت قراءة الملف كنسخة احتياطية صالحة.",
  },
  fr: {
    title: "Sauvegarde et restauration",
    intro:
      "Outil isolé pour enregistrer une copie complète de vos données locales (toutes les tables IndexedDB et les clés mavie.* du localStorage) et vérifier qu'elles sont lisibles et restaurables. Cet outil ne modifie pas vos données lors du téléchargement ou de la vérification.",
    download: "Télécharger une sauvegarde",
    verify: "Vérifier une sauvegarde (choisir un fichier)",
    restore: "Restaurer depuis une sauvegarde (choisir un fichier)",
    working: "En cours…",
    rows: "enreg.",
    keys: "clé(s)",
    verifyOk: "Sauvegarde intègre et restaurable ✅",
    verifyFail: "Échec de la vérification :",
    restoreConfirm1: "Ceci réécrira les enregistrements du fichier par-dessus les données ayant le même identifiant. Continuer ?",
    restoreConfirm2: "Dernière confirmation : restaurer maintenant ?",
    restoreDone: "Restauration terminée.",
    restoreCancelled: "Restauration annulée.",
    badFile: "Impossible de lire le fichier comme une sauvegarde valide.",
  },
} as const;

async function readBackupFile(file: File): Promise<AcademyBackup> {
  const text = await file.text();
  return JSON.parse(text) as AcademyBackup;
}

export function BackupToolView() {
  const { locale } = useLanguage();
  const t = L[locale === "fr" ? "fr" : "ar"];
  const [busy, setBusy] = useState(false);
  const [lines, setLines] = useState<string[]>([]);

  function log(...msg: string[]) {
    setLines((prev) => [...prev, ...msg]);
  }

  async function onDownload() {
    setBusy(true);
    setLines([]);
    try {
      const local =
        typeof window !== "undefined" ? snapshotLocalStorage(window.localStorage) : {};
      const backup = await exportBackup(db, local);
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `mavie-backup-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-")}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      log(
        `${backup.counts.storesTotal} ${t.rows} · ${backup.counts.local} ${t.keys}`,
        ...Object.entries(backup.counts.stores)
          .filter(([, n]) => n > 0)
          .map(([name, n]) => `• ${name}: ${n} ${t.rows}`),
      );
    } finally {
      setBusy(false);
    }
  }

  async function onVerify(file: File) {
    setBusy(true);
    setLines([]);
    try {
      let backup: AcademyBackup;
      try {
        backup = await readBackupFile(file);
      } catch {
        log(t.badFile);
        return;
      }
      const shape = verifyBackupShape(backup);
      if (!shape.ok) {
        log(`${t.verifyFail} ${shape.problems.join(" ")}`);
        return;
      }
      const restorable = await verifyRestorable(backup, makeTempDb);
      if (!restorable.ok) {
        log(`${t.verifyFail} ${restorable.problems.join(" ")}`);
        return;
      }
      log(
        t.verifyOk,
        `${backup.counts.storesTotal} ${t.rows} · ${backup.counts.local} ${t.keys}`,
      );
    } finally {
      setBusy(false);
    }
  }

  async function onRestore(file: File) {
    if (!window.confirm(t.restoreConfirm1)) {
      log(t.restoreCancelled);
      return;
    }
    if (!window.confirm(t.restoreConfirm2)) {
      log(t.restoreCancelled);
      return;
    }
    setBusy(true);
    setLines([]);
    try {
      let backup: AcademyBackup;
      try {
        backup = await readBackupFile(file);
      } catch {
        log(t.badFile);
        return;
      }
      const result = await restoreBackup(db, backup, (key, value) => {
        window.localStorage.setItem(key, value);
      });
      const total = Object.values(result.storesWritten).reduce((a, b) => a + b, 0);
      log(t.restoreDone, `${total} ${t.rows} · ${result.localWritten} ${t.keys}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Container className="max-w-2xl space-y-6 py-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.intro}</p>
      </header>

      <div className="flex flex-col gap-3">
        <Button type="button" onClick={onDownload} disabled={busy}>
          {busy ? t.working : t.download}
        </Button>

        <label className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:bg-muted">
          {t.verify}
          <input
            type="file"
            accept="application/json"
            className="hidden"
            disabled={busy}
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (f) void onVerify(f);
            }}
          />
        </label>

        <label className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-rose-500/50 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-500/10 dark:text-rose-400">
          {t.restore}
          <input
            type="file"
            accept="application/json"
            className="hidden"
            disabled={busy}
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (f) void onRestore(f);
            }}
          />
        </label>
      </div>

      {lines.length > 0 && (
        <pre className="max-h-80 overflow-auto rounded-lg border border-border bg-muted/40 p-3 text-xs leading-relaxed whitespace-pre-wrap">
          {lines.join("\n")}
        </pre>
      )}
    </Container>
  );
}
