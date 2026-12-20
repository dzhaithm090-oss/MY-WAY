"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, Download, Trash2, FileJson, AlertTriangle, CheckCircle2, Info, Eye, X, Layers } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useCatalog, useImportedLessons } from "@/hooks/useGerman";
import {
  importContentPack,
  deleteImportedLesson,
  clearImportedLessons,
} from "@/lib/repositories/germanContentRepository";
import {
  exportContent,
  exportFullBackup,
  previewImport,
  applyImport,
  type ApplyResult,
} from "@/lib/repositories/germanTransferRepository";
import { sampleContentPack, parseContentPack, type ContentPack, type ImportedLesson } from "@/lib/german/importSchema";
import {
  validateBackup,
  type GermanBackup,
  type LessonDiff,
  type ConflictDecisions,
} from "@/lib/german/transfer";
import { lessonCount, type Classification, type VerificationStatus } from "@/lib/german/curriculum";
import { cn } from "@/lib/utils";

function downloadJson(data: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const CLASS_TINT: Record<Classification, string> = {
  "verified-momente": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  "original-supplementary": "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  "ai-generated": "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  "awaiting-source": "bg-amber-500/10 text-amber-600 dark:text-amber-400",
};

export function ContentManagerView() {
  const { dict: t, locale } = useLanguage();
  const L = locale === "fr" ? "fr" : "ar";
  const books = useCatalog();
  const imported = useImportedLessons();

  const [text, setText] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [okCount, setOkCount] = useState<number | null>(null);
  const [preview, setPreview] = useState<ContentPack | null>(null);

  useAssistantContext({ module: "german", data: { view: "content-manager" } });

  // Lesson ids already in the catalog (base + imported) → "update" vs "new".
  const existingIds = useMemo(
    () => new Set(books.flatMap((b) => b.units.flatMap((u) => u.lessons.map((l) => l.id)))),
    [books],
  );

  /** Validate then show a preview; nothing is written until the user confirms. */
  function validateAndPreview(json: string) {
    const res = parseContentPack(json);
    if (res.ok && res.pack) {
      setPreview(res.pack);
      setErrors([]);
      setOkCount(null);
    } else {
      setErrors(res.errors);
      setPreview(null);
      setOkCount(null);
    }
  }

  async function confirmImport() {
    if (!preview) return;
    const n = await importContentPack(preview);
    setOkCount(n);
    setPreview(null);
    setText("");
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const content = await file.text();
    setText(content);
    validateAndPreview(content);
    e.target.value = "";
  }

  function downloadTemplate() {
    const blob = new Blob([JSON.stringify(sampleContentPack(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "momente-content-template.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Container className="max-w-3xl space-y-6 py-6">
      <Link href="/german" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
        {t.german.backToAcademy}
      </Link>

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t.german.manage.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.german.manage.subtitle}</p>
      </div>

      {/* Copyright / honesty note */}
      <Card className="flex items-start gap-3 border-amber-500/30 bg-amber-500/5 p-4">
        <Info className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" strokeWidth={1.75} />
        <p className="text-sm text-muted-foreground">{t.german.manage.copyrightNote}</p>
      </Card>

      {/* Curriculum overview */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold">{t.german.manage.overviewTitle}</h2>
        <div className="grid gap-2">
          {books.map((b) => {
            const count = lessonCount(b);
            return (
              <Card key={b.id} className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{b.title[L]}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {b.meta.sourceBook ?? b.id}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {count} {t.german.manage.lessonsCount}
                  </span>
                  <ClassBadge c={b.meta.classification} v={b.meta.verification} t={t} />
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Import */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold">{t.german.manage.importTitle}</h2>
        <Card className="space-y-3 p-5">
          <label htmlFor="pack-json" className="text-xs font-medium text-muted-foreground">
            {t.german.manage.pasteLabel}
          </label>
          <textarea
            id="pack-json"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.german.manage.pastePlaceholder}
            rows={6}
            dir="ltr"
            className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => validateAndPreview(text)} disabled={!text.trim()} className="gap-2">
              <Eye className="size-4" strokeWidth={2} />
              {t.german.manage.previewButton}
            </Button>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted">
              <FileJson className="size-4" strokeWidth={2} />
              {t.german.manage.uploadLabel}
              <input type="file" accept="application/json,.json" onChange={onFile} className="hidden" />
            </label>
            <Button variant="ghost" onClick={downloadTemplate} className="gap-2">
              <Download className="size-4" strokeWidth={2} />
              {t.german.manage.downloadTemplate}
            </Button>
          </div>

          {okCount !== null && (
            <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-4" strokeWidth={2} />
              {t.german.manage.success} {okCount} {t.german.manage.lessonsUnit}
            </p>
          )}

          {/* Preview before committing */}
          {preview && (
            <div className="space-y-2 rounded-lg border border-accent/30 bg-accent/5 p-3">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 text-sm font-medium">
                  <Eye className="size-4 text-accent-foreground" strokeWidth={2} />
                  {t.german.manage.previewTitle} ({preview.lessons.length})
                </p>
                <button type="button" onClick={() => setPreview(null)} aria-label={t.german.manage.cancel} className="text-muted-foreground hover:text-foreground">
                  <X className="size-4" strokeWidth={2} />
                </button>
              </div>
              <ul className="space-y-2">
                {preview.lessons.map((l) => (
                  <PreviewRow key={l.id} lesson={l} isUpdate={existingIds.has(l.id)} t={t} />
                ))}
              </ul>
              <Button onClick={() => void confirmImport()} className="gap-2">
                <Upload className="size-4" strokeWidth={2} />
                {t.german.manage.confirmImport}
              </Button>
            </div>
          )}
          {errors.length > 0 && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3">
              <p className="flex items-center gap-2 text-sm font-medium text-rose-600 dark:text-rose-400">
                <AlertTriangle className="size-4" strokeWidth={2} />
                {t.german.manage.errorsTitle}
              </p>
              <ul className="mt-2 list-inside list-disc space-y-0.5 text-xs text-muted-foreground" dir="ltr">
                {errors.map((e, i) => (
                  <li key={i}>{e}</li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      </section>

      {/* Device transfer (export / import JSON) */}
      <TransferPanel t={t} />

      {/* Imported list */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">{t.german.manage.importedTitle}</h2>
          {imported && imported.length > 0 && (
            <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-rose-600 dark:text-rose-400" onClick={() => void clearImportedLessons()}>
              <Trash2 className="size-3.5" strokeWidth={2} />
              {t.german.manage.clearAll}
            </Button>
          )}
        </div>
        <Card className="p-4">
          {imported && imported.length === 0 && (
            <p className="text-sm text-muted-foreground">{t.german.manage.importedEmpty}</p>
          )}
          <ul className="divide-y divide-border">
            {(imported ?? []).map((l) => (
              <li key={l.id} className="flex items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{l.title.de}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {l.bookId} · {l.unitId}
                    {l.content ? ` · ${t.german.manage.studiable}` : ` · ${t.german.manage.metadataOnly}`}
                    {" · "}{t.german.manage.version} {l.updatedAt.slice(0, 10)}
                  </p>
                </div>
                <ClassBadge c={l.classification} v={l.verification} t={t} />
                <button
                  type="button"
                  onClick={() => void deleteImportedLesson(l.id)}
                  aria-label={t.german.manage.delete}
                  className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-rose-600 dark:hover:text-rose-400"
                >
                  <Trash2 className="size-4" strokeWidth={2} />
                </button>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      {/* What I need */}
      <Card className="space-y-2 bg-brand-glow p-5">
        <h2 className="text-sm font-semibold">{t.german.manage.whatINeedTitle}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t.german.manage.whatINeed}</p>
      </Card>
    </Container>
  );
}

function TransferPanel({ t }: { t: ReturnType<typeof useLanguage>["dict"] }) {
  const tr = t.german.manage.transfer;
  const [backup, setBackup] = useState<GermanBackup | null>(null);
  const [diff, setDiff] = useState<LessonDiff[] | null>(null);
  const [decisions, setDecisions] = useState<ConflictDecisions>({});
  const [errors, setErrors] = useState<string[]>([]);
  const [result, setResult] = useState<ApplyResult | null>(null);
  const [failed, setFailed] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  function resetMessages() {
    setErrors([]);
    setResult(null);
    setFailed(false);
    setNote(null);
  }

  async function onExportContent() {
    resetMessages();
    const pack = await exportContent();
    if (pack.lessons.length === 0) {
      setNote(tr.exportEmpty);
      return;
    }
    downloadJson(pack, "momente-content-export.json");
  }

  async function onExportBackup() {
    resetMessages();
    const b = await exportFullBackup();
    downloadJson(b, "mavie-german-backup.json");
  }

  async function onImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    resetMessages();
    setBackup(null);
    setDiff(null);
    setDecisions({});
    let parsed: unknown;
    try {
      parsed = JSON.parse(await file.text());
    } catch {
      setErrors(["Invalid JSON."]);
      return;
    }
    const res = validateBackup(parsed);
    if (!res.ok || !res.backup) {
      setErrors(res.errors);
      return;
    }
    setBackup(res.backup);
    setDiff(await previewImport(res.backup.content));
  }

  async function confirm() {
    if (!backup) return;
    try {
      const r = await applyImport(backup, decisions);
      setResult(r);
      setBackup(null);
      setDiff(null);
      setDecisions({});
    } catch {
      setFailed(true);
    }
  }

  const conflicts = diff?.filter((d) => d.status === "conflict") ?? [];
  const counts = {
    neu: diff?.filter((d) => d.status === "new").length ?? 0,
    identical: diff?.filter((d) => d.status === "identical").length ?? 0,
    conflict: conflicts.length,
  };
  const progressCount = backup?.progress
    ? backup.progress.lessonProgress.length +
      backup.progress.vocabProgress.length +
      backup.progress.testResults.length +
      backup.progress.mistakes.length +
      backup.progress.notes.length
    : 0;

  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold">{tr.title}</h2>
      <Card className="space-y-3 p-5">
        <p className="text-sm text-muted-foreground">{tr.desc}</p>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" onClick={() => void onExportContent()} className="gap-2">
            <Download className="size-4" strokeWidth={2} />
            {tr.exportContent}
          </Button>
          <Button variant="ghost" onClick={() => void onExportBackup()} className="gap-2">
            <Download className="size-4" strokeWidth={2} />
            {tr.exportBackup}
          </Button>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted">
            <Upload className="size-4" strokeWidth={2} />
            {tr.importBackup}
            <input type="file" accept="application/json,.json" onChange={onImportFile} className="hidden" />
          </label>
        </div>

        {note && <p className="text-sm text-muted-foreground">{note}</p>}

        {result && (
          <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="size-4" strokeWidth={2} />
            {tr.ok} {result.added} {tr.added} · {result.updated} {tr.updated} ·{" "}
            {result.skippedIdentical + result.skippedKept} {tr.skipped} · {result.progressWritten} {tr.progress}
          </p>
        )}
        {failed && (
          <p className="flex items-center gap-2 text-sm text-rose-600 dark:text-rose-400">
            <AlertTriangle className="size-4" strokeWidth={2} />
            {tr.failed}
          </p>
        )}

        {/* Backup import preview + conflict decisions */}
        {backup && diff && (
          <div className="space-y-3 rounded-lg border border-accent/30 bg-accent/5 p-3">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 text-sm font-medium">
                <Eye className="size-4" strokeWidth={2} />
                {tr.previewTitle}
              </p>
              <button
                type="button"
                onClick={() => {
                  setBackup(null);
                  setDiff(null);
                  setDecisions({});
                }}
                aria-label={t.german.manage.cancel}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" strokeWidth={2} />
              </button>
            </div>

            <p className="text-xs text-muted-foreground" dir="ltr">
              {counts.neu} {tr.diffNew} · {counts.identical} {tr.diffIdentical} · {counts.conflict} {tr.diffConflict}
              {progressCount > 0 && ` · ${progressCount} ${tr.progressInBackup}`}
            </p>

            {conflicts.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-amber-600 dark:text-amber-400">{tr.conflictsTitle}</p>
                  <button
                    type="button"
                    onClick={() =>
                      setDecisions((d) => {
                        const next = { ...d };
                        for (const c of conflicts) next[c.lesson.id] = "replace";
                        return next;
                      })
                    }
                    className="text-xs font-medium text-accent-foreground underline-offset-2 hover:underline"
                  >
                    {tr.replaceAll}
                  </button>
                </div>
                <p className="text-[11px] text-muted-foreground">{tr.conflictNote}</p>
                <ul className="space-y-1.5">
                  {conflicts.map((c) => {
                    const replace = decisions[c.lesson.id] === "replace";
                    return (
                      <li
                        key={c.lesson.id}
                        className="flex items-center justify-between gap-2 rounded-md border border-border bg-background px-2.5 py-1.5"
                      >
                        <span className="min-w-0 truncate text-xs">{c.lesson.title.de}</span>
                        <div className="flex shrink-0 overflow-hidden rounded-md border border-border text-[11px]">
                          <button
                            type="button"
                            onClick={() => setDecisions((d) => ({ ...d, [c.lesson.id]: "keep" }))}
                            className={cn("px-2 py-1", !replace ? "bg-muted font-medium" : "text-muted-foreground")}
                          >
                            {tr.keep}
                          </button>
                          <button
                            type="button"
                            onClick={() => setDecisions((d) => ({ ...d, [c.lesson.id]: "replace" }))}
                            className={cn(
                              "px-2 py-1",
                              replace ? "bg-rose-500/15 font-medium text-rose-600 dark:text-rose-400" : "text-muted-foreground",
                            )}
                          >
                            {tr.replace}
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <Button onClick={() => void confirm()} className="gap-2">
              <Upload className="size-4" strokeWidth={2} />
              {tr.confirm}
            </Button>
          </div>
        )}

        {errors.length > 0 && (
          <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3">
            <p className="flex items-center gap-2 text-sm font-medium text-rose-600 dark:text-rose-400">
              <AlertTriangle className="size-4" strokeWidth={2} />
              {tr.invalid}
            </p>
            <ul className="mt-2 list-inside list-disc space-y-0.5 text-xs text-muted-foreground" dir="ltr">
              {errors.map((e, i) => (
                <li key={i}>{e}</li>
              ))}
            </ul>
          </div>
        )}
      </Card>
    </section>
  );
}

function PreviewRow({
  lesson,
  isUpdate,
  t,
}: {
  lesson: ImportedLesson;
  isUpdate: boolean;
  t: ReturnType<typeof useLanguage>["dict"];
}) {
  const c = lesson.content;
  const summary = c
    ? `Wortschatz ${c.wortschatz.length} · Grammatik ${c.grammatik.length} · Übungen ${c.uebungen.length} · Test ${c.lektionstest.length}`
    : t.german.manage.metadataOnly;
  return (
    <li className="rounded-lg border border-border bg-background p-2.5">
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-0 truncate text-sm font-medium">{lesson.title.de}</p>
        <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", isUpdate ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400")}>
          {isUpdate ? t.german.manage.statusUpdate : t.german.manage.statusNew}
        </span>
      </div>
      <p className="truncate text-xs text-muted-foreground">{lesson.bookId} · {lesson.unitId}</p>
      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground" dir="ltr">
        <Layers className="size-3" strokeWidth={2} />
        {summary}
      </p>
    </li>
  );
}

function ClassBadge({
  c,
  v,
  t,
}: {
  c: Classification;
  v: VerificationStatus;
  t: ReturnType<typeof useLanguage>["dict"];
}) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1" title={t.german.verification[v]}>
      <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", CLASS_TINT[c])}>
        {t.german.classification[c]}
      </span>
    </span>
  );
}
