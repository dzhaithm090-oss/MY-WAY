"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, FileText, Printer, Save, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { triText } from "@/lib/dental/facts";
import { DOC_TEMPLATES } from "@/lib/dental/academy";
import type { DocTemplate } from "@/lib/dental/academy/documents";
import type { Tri } from "@/lib/dental/academy/types";

const UI = {
  learn: { fr: "Objectif & consignes", ar: "الهدف والتعليمات", en: "Purpose & instructions" },
  personalize: { fr: "Personnaliser", ar: "التخصيص", en: "Personalize" },
  preview: { fr: "Aperçu du document", ar: "معاينة الوثيقة", en: "Document preview" },
  print: { fr: "Imprimer / PDF", ar: "طباعة / PDF", en: "Print / PDF" },
  save: { fr: "Enregistrer le brouillon", ar: "حفظ المسودّة", en: "Save draft" },
  saved: { fr: "Brouillon enregistré", ar: "حُفظت المسودّة", en: "Draft saved" },
  note: { fr: "Aucune donnée patient, signature ou cachet n'est générée automatiquement — à compléter par le praticien.", ar: "لا تُولّد أيّ بيانات مريض أو توقيع أو ختم تلقائياً — يكملها الطبيب.", en: "No patient data, signature or stamp is auto-generated — the clinician fills these in." },
};

function fill(body: string, values: Record<string, string>): string {
  return body.replace(/\{\{(\w+)\}\}/g, (_, k) => values[k] || `[${k}]`);
}

export function DentalDocuments() {
  const { locale } = useLanguage();
  const tr = (t: Tri) => triText(t, locale);
  const [open, setOpen] = useState<DocTemplate | null>(null);

  if (open) return <TemplateEditor template={open} tr={tr} locale={locale} onBack={() => setOpen(null)} />;

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">{tr(UI.note)}</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {DOC_TEMPLATES.map((d) => (
          <li key={d.id}>
            <button type="button" onClick={() => setOpen(d)} className="flex w-full items-start gap-2 rounded-lg border border-border bg-card p-3 text-start hover:border-sky-400">
              <FileText className="mt-0.5 size-4 shrink-0 text-sky-500" strokeWidth={1.75} />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium leading-snug">{tr(d.title)}</span>
                <span className="mt-0.5 line-clamp-2 block text-xs text-muted-foreground">{tr(d.purpose)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TemplateEditor({ template, tr, locale, onBack }: { template: DocTemplate; tr: (t: Tri) => string; locale: string; onBack: () => void }) {
  const storeKey = `mavie.dental.doc.${template.id}`;
  const [values, setValues] = useState<Record<string, string>>({});
  const [savedMsg, setSavedMsg] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration
      setValues(JSON.parse(localStorage.getItem(storeKey) ?? "{}"));
    } catch {
      /* ignore */
    }
  }, [storeKey]);

  const bodyTemplate = locale === "ar" ? template.body.ar : template.body.fr;
  const preview = useMemo(() => fill(bodyTemplate, values), [bodyTemplate, values]);

  const save = () => {
    try {
      localStorage.setItem(storeKey, JSON.stringify(values));
      setSavedMsg(true);
      setTimeout(() => setSavedMsg(false), 1500);
    } catch {
      /* ignore */
    }
  };

  const print = () => {
    const w = window.open("", "_blank", "width=800,height=900");
    if (!w) return;
    const dir = locale === "ar" ? "rtl" : "ltr";
    w.document.write(
      `<!doctype html><html dir="${dir}"><head><meta charset="utf-8"><title>${tr(template.title)}</title>` +
        `<style>body{font-family:system-ui,Arial,sans-serif;white-space:pre-wrap;line-height:1.6;padding:32px;font-size:14px}</style>` +
        `</head><body>${preview.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c] as string)}</body></html>`,
    );
    w.document.close();
    w.focus();
    w.print();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button type="button" onClick={onBack} className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted">
          <ArrowLeft className="size-4 rtl:-scale-x-100" strokeWidth={2} />
        </button>
        <h2 className="flex items-center gap-2 text-lg font-semibold"><FileText className="size-5 text-sky-500" strokeWidth={1.75} />{tr(template.title)}</h2>
      </div>

      {/* LEARN */}
      <Card className="p-4">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-sky-300"><BookOpen className="size-4" />{tr(UI.learn)}</h3>
        <p className="mt-1.5 text-sm text-foreground/90">{tr(template.purpose)}</p>
        <ul className="mt-2 list-disc space-y-1 ps-5 text-sm text-muted-foreground">
          {template.instructions.map((x, i) => <li key={i}>{tr(x)}</li>)}
        </ul>
      </Card>

      {/* PERSONALIZE */}
      <Card className="p-4">
        <h3 className="text-sm font-semibold text-sky-700 dark:text-sky-300">{tr(UI.personalize)}</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {template.fields.map((f) => (
            <label key={f.key} className={f.multiline ? "sm:col-span-2 flex flex-col gap-1 text-xs font-medium text-muted-foreground" : "flex flex-col gap-1 text-xs font-medium text-muted-foreground"}>
              {tr(f.label)}
              {f.multiline ? (
                <textarea
                  value={values[f.key] ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                  className="h-20 rounded-lg border border-border bg-background p-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              ) : (
                <input
                  value={values[f.key] ?? ""}
                  onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                  className="h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              )}
            </label>
          ))}
        </div>
      </Card>

      {/* MODEL / preview */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-sky-700 dark:text-sky-300">{tr(UI.preview)}</h3>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={save} className="gap-1.5"><Save className="size-4" />{savedMsg ? tr(UI.saved) : tr(UI.save)}</Button>
            <Button size="sm" onClick={print} className="gap-1.5"><Printer className="size-4" />{tr(UI.print)}</Button>
          </div>
        </div>
        <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-border bg-background p-3 text-sm leading-relaxed text-foreground">{preview}</pre>
      </Card>
    </div>
  );
}
