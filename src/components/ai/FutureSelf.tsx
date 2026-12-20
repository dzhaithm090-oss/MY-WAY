"use client";

import { useState } from "react";
import { Plus, Mail, Lock, Pencil, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useAssistantContext } from "@/components/providers/AssistantProvider";
import { useNow } from "@/lib/datetime";
import { toDateKey } from "@/lib/dates";
import { useLetters } from "@/hooks/useAi";
import { createLetter, updateLetter, deleteLetter } from "@/lib/repositories/aiRepository";
import type { AiLetter } from "@/lib/db/types";
import { AiToolShell, AiField, aiInputCls, fmt } from "./shared";

export function FutureSelf() {
  const { dict } = useLanguage();
  const a = dict.ai;
  const f = a.future;
  const now = useNow();
  const todayKey = now ? toDateKey(now) : null;
  const letters = useLetters();
  const [editing, setEditing] = useState<AiLetter | "new" | null>(null);
  useAssistantContext({ module: "ai", data: { view: "future" } });

  const future = (letters ?? []).filter((l) => todayKey && l.deliveryDate > todayKey);
  const past = (letters ?? []).filter((l) => todayKey && l.deliveryDate <= todayKey);

  return (
    <AiToolShell title={a.tools.future.title} subtitle={a.tools.future.desc}>
      <div className="flex justify-end">
        <Button onClick={() => setEditing("new")} className="gap-2">
          <Plus className="size-4" strokeWidth={2} />
          {f.newTitle}
        </Button>
      </div>

      {editing && todayKey && (
        <LetterForm letter={editing === "new" ? null : editing} defaultDate={todayKey} onDone={() => setEditing(null)} />
      )}

      {!letters ? (
        <p className="py-8 text-center text-sm text-muted-foreground">…</p>
      ) : letters.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">{f.empty}</p>
      ) : (
        <div className="space-y-5">
          {future.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-sm font-semibold text-muted-foreground">{f.timelineFuture}</h2>
              {future.map((l) => (
                <Card key={l.id} className="flex items-start gap-3 p-4">
                  <Lock className="mt-0.5 size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{l.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{fmt(f.scheduledFor, { date: l.deliveryDate })}</p>
                    <p className="mt-1 text-xs italic text-muted-foreground">{f.locked}</p>
                  </div>
                  <LetterActions letter={l} onEdit={() => setEditing(l)} editLabel={f.edit} deleteLabel={a.delete} />
                </Card>
              ))}
            </section>
          )}

          {past.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-sm font-semibold text-muted-foreground">{f.timelinePast}</h2>
              {past.map((l) => (
                <Card key={l.id} className="space-y-2 p-4">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 size-4 shrink-0 text-accent-foreground" strokeWidth={1.75} />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{l.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {f.delivered} · {l.deliveryDate}
                      </p>
                    </div>
                    <LetterActions letter={l} onEdit={() => setEditing(l)} editLabel={f.edit} deleteLabel={a.delete} />
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">{l.body}</p>
                </Card>
              ))}
            </section>
          )}
        </div>
      )}
    </AiToolShell>
  );
}

function LetterActions({
  letter,
  onEdit,
  editLabel,
  deleteLabel,
}: {
  letter: AiLetter;
  onEdit: () => void;
  editLabel: string;
  deleteLabel: string;
}) {
  return (
    <div className="flex shrink-0 gap-1">
      <button
        type="button"
        onClick={onEdit}
        aria-label={editLabel}
        className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <Pencil className="size-4" strokeWidth={2} />
      </button>
      <button
        type="button"
        onClick={() => void deleteLetter(letter.id)}
        aria-label={deleteLabel}
        className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-red-500"
      >
        <Trash2 className="size-4" strokeWidth={2} />
      </button>
    </div>
  );
}

function LetterForm({
  letter,
  defaultDate,
  onDone,
}: {
  letter: AiLetter | null;
  defaultDate: string;
  onDone: () => void;
}) {
  const { dict } = useLanguage();
  const a = dict.ai;
  const f = a.future;
  const [title, setTitle] = useState(letter?.title ?? "");
  const [body, setBody] = useState(letter?.body ?? "");
  const [date, setDate] = useState(letter?.deliveryDate ?? defaultDate);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!title.trim() || !body.trim() || busy) return;
    setBusy(true);
    if (letter) await updateLetter(letter.id, { title, body, deliveryDate: date });
    else await createLetter({ title, body, deliveryDate: date });
    onDone();
  };

  return (
    <Card className="space-y-3 p-5">
      <AiField label={f.titleLabel}>
        <input className={aiInputCls} value={title} onChange={(e) => setTitle(e.target.value)} />
      </AiField>
      <AiField label={f.bodyLabel}>
        <textarea
          className={`${aiInputCls} h-32 resize-none py-2`}
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
      </AiField>
      <AiField label={f.deliveryLabel}>
        <input type="date" className={aiInputCls} value={date} onChange={(e) => setDate(e.target.value)} />
      </AiField>
      <div className="flex gap-2">
        <Button onClick={() => void submit()} disabled={!title.trim() || !body.trim() || busy}>
          {a.save}
        </Button>
        <Button variant="ghost" onClick={onDone}>
          {a.cancel}
        </Button>
      </div>
    </Card>
  );
}
