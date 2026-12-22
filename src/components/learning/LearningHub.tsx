"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import {
  CalendarCheck,
  Brain,
  RefreshCcw,
  AlertTriangle,
  BarChart3,
  Network,
  History as HistoryIcon,
  Swords,
  Stethoscope,
  Sparkles,
  Headphones,
  BookOpen,
  ImageIcon,
  GraduationCap,
  ClipboardList,
  ScanLine,
  ArrowLeft,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  engine,
  type LearnDomain,
  type ExpLocale,
  type RecallCard,
  type HubSummary,
  type LearnMetrics,
  type BattleResult,
  type KnowledgeMap,
  type HistoryEntry,
  type ClinicalCaseView,
  clinicalCases,
  getCards,
} from "@/lib/learning";
import { LABELS, type HubLabels } from "./labels";
import { TrainingRunner } from "./TrainingRunner";
import { ClinicalCaseSimulator } from "./ClinicalCaseSimulator";
import { TreatmentPlanner } from "./TreatmentPlanner";
import { ImageQuiz } from "./ImageQuiz";
import { AiTutorPanel } from "./AiTutorPanel";
import { AnalyticsPanel, StudyBattlePanel, KnowledgeMapPanel, HistoryPanel } from "./panels";
import { dentalImageQuiz, type ImageQuizItem } from "@/lib/learning/sources/dentalImageQuiz";

type View =
  | "home"
  | "daily"
  | "recall"
  | "review"
  | "mistakes"
  | "analytics"
  | "map"
  | "history"
  | "battle"
  | "clinical"
  | "ai"
  | "listening"
  | "reading"
  | "image"
  | "goethe"
  | "planner"
  | "imagequiz";
const EXP: ExpLocale[] = ["ar", "fr", "en"];
const EXP_LABEL: Record<ExpLocale, string> = { ar: "العربية", fr: "Français", en: "English" };
const todayStr = () => new Date().toISOString().slice(0, 10);

const ALL_VIEWS: View[] = [
  "home", "daily", "recall", "review", "mistakes", "analytics", "map", "history",
  "battle", "clinical", "ai", "listening", "reading", "image", "goethe", "planner", "imagequiz",
];
const GERMAN_ONLY = new Set<View>(["listening", "reading", "image", "goethe"]);
const DENTAL_ONLY = new Set<View>(["clinical", "planner", "imagequiz"]);

export function LearningHub() {
  const { locale } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const labels: HubLabels = LABELS[locale === "fr" ? "fr" : "ar"];

  // Navigation state lives in the URL so Browser/phone Back & Forward, deep
  // links and refresh all follow the real visit sequence. `exp` is a display
  // preference, so it stays local.
  const domain: LearnDomain = searchParams.get("domain") === "dental" ? "dental" : "german";
  const group = searchParams.get("group") ?? undefined;
  const rawView = (searchParams.get("view") ?? "home") as View;
  const view: View =
    !ALL_VIEWS.includes(rawView) ||
    (GERMAN_ONLY.has(rawView) && domain !== "german") ||
    (DENTAL_ONLY.has(rawView) && domain !== "dental")
      ? "home"
      : rawView;
  const [exp, setExp] = useState<ExpLocale>(locale === "fr" ? "fr" : "ar");

  const [summary, setSummary] = useState<HubSummary | null>(null);
  const [sessionCards, setSessionCards] = useState<RecallCard[] | null>(null);
  const [metrics, setMetrics] = useState<LearnMetrics | null>(null);
  const [battle, setBattle] = useState<BattleResult | null>(null);
  const [map, setMap] = useState<KnowledgeMap | null>(null);
  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[] | null>(null);
  const [caseViews, setCaseViews] = useState<ClinicalCaseView[] | null>(null);
  const [imageQuizItems, setImageQuizItems] = useState<ImageQuizItem[] | null>(null);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  // Tracks the last navigation signature so the loader can tell a real view
  // change from a mere explanation-language switch.
  const navRef = useRef({ view: "home" as View, domain, group, exp });

  const refreshSummary = useCallback(async () => {
    setSummary(await engine.hubSummary(domain, exp));
  }, [domain, exp]);

  // Load the per-domain summary from the engine (reads IndexedDB) whenever the
  // domain or explanation locale changes. setState runs in the async callback,
  // the documented data-fetch pattern.
  useEffect(() => {
    let alive = true;
    engine.hubSummary(domain, exp).then((s) => {
      if (alive) setSummary(s);
    });
    return () => {
      alive = false;
    };
  }, [domain, exp]);

  // Load the data for the active view whenever the URL-driven view (or the
  // domain / explanation locale / topic group) changes — this is what makes
  // Back, Forward, deep links and refresh all land on a correctly-loaded view.
  useEffect(() => {
    const prev = navRef.current;
    // A pure explanation-language switch (same view/domain/group) must NOT
    // restart a running activity: re-localise it in place, keeping its order
    // and all progress (current question, given answers, score).
    const onlyExpChanged =
      prev.view === view && prev.domain === domain && prev.group === group && prev.exp !== exp;
    navRef.current = { view, domain, group, exp };

    let alive = true;
    (async () => {
      if (onlyExpChanged) {
        const byId = new Map(getCards(domain, exp).map((c) => [c.id, c]));
        setSessionCards((cur) => (cur ? cur.map((c) => byId.get(c.id) ?? c) : cur));
        setCaseViews((cur) => (cur ? clinicalCases(exp) : cur));
        setImageQuizItems((cur) => (cur ? dentalImageQuiz(exp) : cur));
        if (view === "map") {
          const mp = await engine.knowledgeMap(domain, exp);
          if (alive) setMap(mp);
        }
        return;
      }
      if (view === "daily") {
        if (alive) setSessionCards(engine.dailyPlan(domain, exp, todayStr()));
      } else if (view === "recall") {
        setSessionCards(null);
        const c = await engine.recallSession(domain, exp, { size: 10, group });
        if (alive) setSessionCards(c);
      } else if (view === "listening") {
        setSessionCards(null);
        const c = await engine.recallSession(domain, exp, { size: 10, kind: "listening" });
        if (alive) setSessionCards(c);
      } else if (view === "reading") {
        setSessionCards(null);
        const c = await engine.recallSession(domain, exp, { size: 10, kind: "reading" });
        if (alive) setSessionCards(c);
      } else if (view === "image") {
        setSessionCards(null);
        const c = await engine.recallSession(domain, exp, { size: 10, kind: "imageVocab" });
        if (alive) setSessionCards(c);
      } else if (view === "review") {
        setSessionCards(null);
        const c = await engine.reviewQueue(domain, exp, todayStr());
        if (alive) setSessionCards(c);
      } else if (view === "mistakes") {
        setSessionCards(null);
        const c = await engine.mistakeCards(domain, exp);
        if (alive) setSessionCards(c);
      } else if (view === "clinical" || view === "planner") {
        if (alive) setCaseViews(clinicalCases(exp));
      } else if (view === "imagequiz") {
        if (alive) setImageQuizItems(dentalImageQuiz(exp));
      } else if (view === "analytics") {
        const m = await engine.metrics(domain);
        if (alive) setMetrics(m);
      } else if (view === "battle") {
        const b = await engine.studyBattle(domain, todayStr());
        if (alive) setBattle(b);
      } else if (view === "map") {
        const mp = await engine.knowledgeMap(domain, exp);
        if (alive) setMap(mp);
      } else if (view === "history") {
        const h = await engine.history(domain);
        if (alive) setHistoryEntries(h);
      }
    })();
    return () => {
      alive = false;
    };
  }, [view, domain, exp, group]);

  // Build a hub URL; "home" carries no view param, keeping URLs clean.
  const buildUrl = useCallback(
    (nextDomain: LearnDomain, nextView: View, opts?: { group?: string }) => {
      const p = new URLSearchParams();
      p.set("domain", nextDomain);
      if (nextView !== "home") p.set("view", nextView);
      if (opts?.group) p.set("group", opts.group);
      const q = p.toString();
      return q ? `${pathname}?${q}` : pathname;
    },
    [pathname],
  );

  // Navigation = pushing a history entry (so Back returns to the real previous
  // view). Switching domain resets to that domain's home (never mix domains).
  function openView(next: View) {
    setDoneMsg(null);
    router.push(buildUrl(domain, next));
  }
  function selectDomain(d: LearnDomain) {
    setDoneMsg(null);
    router.push(buildUrl(d, "home"));
  }
  function startGroupRecall(g: string) {
    setDoneMsg(null);
    router.push(buildUrl(domain, "recall", { group: g }));
  }
  // Single back behaviour, shared with the global Top-bar button: step back
  // through real history; fall back to the hub home only with no in-app history.
  function goBack() {
    if (typeof window !== "undefined" && window.history.length > 1) router.back();
    else router.replace(buildUrl(domain, "home"));
  }

  const recordCase = useCallback(
    async (questionCardId: string, given: string) => {
      const res = await engine.recordRecall("dental", exp, questionCardId, given, todayStr());
      return { correct: res.correct };
    },
    [exp],
  );

  const record = useCallback(
    async (card: RecallCard, given: string) => {
      const res = await engine.recordRecall(domain, exp, card.id, given, todayStr());
      return { correct: res.correct };
    },
    [domain, exp],
  );

  const recordPlanner = useCallback(
    (caseId: string, correct: boolean) => engine.recordActivity("dental", "treatmentPlan", caseId, correct),
    [],
  );
  const recordQuiz = useCallback(
    (itemId: string, correct: boolean) => engine.recordActivity("dental", "imageQuiz", itemId, correct),
    [],
  );

  async function onSessionComplete(score: number, total: number) {
    if (view === "daily") await engine.submitDaily(domain, todayStr(), score, total);
    setDoneMsg(`${labels.sessionDone} — ${labels.score}: ${score}/${total}`);
    setSessionCards(null);
    await refreshSummary();
    // Replace (not push) the finished session so Back doesn't re-enter it.
    router.replace(buildUrl(domain, "home"));
  }

  const isTraining =
    view === "daily" ||
    view === "recall" ||
    view === "review" ||
    view === "mistakes" ||
    view === "listening" ||
    view === "reading" ||
    view === "image";

  return (
    <Container className="max-w-4xl space-y-6 py-6">
      {/* Header: domain switch + explanation-language switch */}
      <div className="space-y-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{labels.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{labels.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex overflow-hidden rounded-lg border border-border" role="tablist">
            {(["german", "dental"] as LearnDomain[]).map((d) => (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={d === domain}
                onClick={() => selectDomain(d)}
                className={cn(
                  "px-4 py-1.5 text-sm font-semibold transition-colors",
                  d === domain ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted",
                )}
              >
                {d === "german" ? labels.german : labels.dental}
              </button>
            ))}
          </div>
          <div className="ms-auto inline-flex items-center gap-2">
            <span className="text-[11px] font-medium text-muted-foreground">{labels.explain}</span>
            <div className="inline-flex overflow-hidden rounded-lg border border-border">
              {EXP.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setExp(l)}
                  aria-pressed={l === exp}
                  className={cn(
                    "px-2.5 py-1 text-xs font-semibold transition-colors",
                    l === exp ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted",
                  )}
                >
                  {EXP_LABEL[l]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {doneMsg && (
        <Card className="border-emerald-500/40 bg-emerald-500/10 p-3 text-sm font-medium">{doneMsg}</Card>
      )}

      {view === "home" && (
        <HomeDashboard
          labels={labels}
          domain={domain}
          summary={summary}
          onOpen={openView}
        />
      )}

      {view !== "home" && (
        <div className="space-y-4">
          <Button variant="ghost" size="sm" onClick={goBack} className="gap-1.5">
            <ArrowLeft className="size-4 rtl:-scale-x-100" />
            {labels.back}
          </Button>

          {isTraining &&
            (sessionCards ? (
              <TrainingRunner
                key={`${view}-${domain}-${group ?? ""}`}
                cards={sessionCards}
                labels={labels}
                record={record}
                onComplete={onSessionComplete}
              />
            ) : (
              <p className="text-sm text-muted-foreground">{labels.loading}</p>
            ))}

          {view === "clinical" &&
            (caseViews ? (
              <ClinicalCaseSimulator
                key="clinical-session"
                cases={caseViews}
                labels={labels}
                record={recordCase}
                onComplete={onSessionComplete}
              />
            ) : (
              <Loading labels={labels} />
            ))}

          {view === "planner" &&
            (caseViews ? (
              <TreatmentPlanner
                key="planner-session"
                cases={caseViews}
                labels={labels}
                record={recordPlanner}
                onComplete={onSessionComplete}
              />
            ) : (
              <Loading labels={labels} />
            ))}

          {view === "imagequiz" &&
            (imageQuizItems ? (
              <ImageQuiz
                key="imagequiz-session"
                items={imageQuizItems}
                labels={labels}
                record={recordQuiz}
                onComplete={onSessionComplete}
              />
            ) : (
              <Loading labels={labels} />
            ))}

          {view === "goethe" && (
            <div className="space-y-4">
              <Card className="border-amber-500/40 bg-amber-500/10 p-3 text-xs">{labels.goetheIntro}</Card>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { v: "reading" as View, label: `Lesen · ${labels.reading}`, icon: BookOpen },
                  { v: "listening" as View, label: `Hören · ${labels.listening}`, icon: Headphones },
                  { v: "ai" as View, label: `Schreiben/Sprechen · ${labels.aiTutor}`, icon: Sparkles },
                ].map(({ v, label, icon: Icon }) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => openView(v)}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-start transition-shadow hover:shadow-md"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent-foreground ring-1 ring-accent/25">
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-medium">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {view === "ai" && <AiTutorPanel domain={domain} locale={exp} labels={labels} />}
          {view === "analytics" && (metrics ? <AnalyticsPanel metrics={metrics} labels={labels} /> : <Loading labels={labels} />)}
          {view === "battle" && (battle ? <StudyBattlePanel battle={battle} labels={labels} /> : <Loading labels={labels} />)}
          {view === "map" && (map ? <KnowledgeMapPanel map={map} labels={labels} onPick={startGroupRecall} /> : <Loading labels={labels} />)}
          {view === "history" && (historyEntries ? <HistoryPanel entries={historyEntries} labels={labels} /> : <Loading labels={labels} />)}
        </div>
      )}
    </Container>
  );
}

function Loading({ labels }: { labels: HubLabels }) {
  return <p className="text-sm text-muted-foreground">{labels.loading}</p>;
}

function HomeDashboard({
  labels,
  domain,
  summary,
  onOpen,
}: {
  labels: HubLabels;
  domain: LearnDomain;
  summary: HubSummary | null;
  onOpen: (v: View) => void;
}) {
  const stats = [
    { label: labels.due, value: summary ? String(summary.due) : "—" },
    { label: labels.weak, value: summary ? String(summary.weak) : "—" },
    { label: labels.accuracy, value: summary ? `${Math.round(summary.accuracy * 100)}%` : "—" },
    { label: labels.attempts, value: summary ? String(summary.attempts) : "—" },
  ];
  const activities: { v: View; label: string; icon: typeof Brain; badge?: number }[] = [
    { v: "daily", label: labels.dailyChallenge, icon: CalendarCheck },
    { v: "recall", label: labels.activeRecall, icon: Brain },
    { v: "review", label: labels.review, icon: RefreshCcw, badge: summary?.due },
    { v: "mistakes", label: labels.mistakes, icon: AlertTriangle, badge: summary?.weak },
    { v: "ai", label: domain === "german" ? labels.aiTutor : labels.aiExaminer, icon: Sparkles },
    // German-only media modalities (real content; browser TTS for listening).
    ...(domain === "german"
      ? [
          { v: "listening" as View, label: labels.listening, icon: Headphones },
          { v: "reading" as View, label: labels.reading, icon: BookOpen },
          { v: "image" as View, label: labels.imageVocab, icon: ImageIcon },
          { v: "goethe" as View, label: labels.goetheB2, icon: GraduationCap },
        ]
      : []),
    // Dental-only: authored clinical simulator, treatment planner, image quiz.
    ...(domain === "dental"
      ? [
          { v: "clinical" as View, label: labels.clinicalCases, icon: Stethoscope },
          { v: "planner" as View, label: labels.treatmentPlanner, icon: ClipboardList },
          { v: "imagequiz" as View, label: labels.imageQuiz, icon: ScanLine },
        ]
      : []),
    { v: "analytics", label: labels.analytics, icon: BarChart3 },
    { v: "battle", label: labels.studyBattle, icon: Swords },
    { v: "map", label: labels.knowledgeMap, icon: Network },
    { v: "history", label: labels.history, icon: HistoryIcon },
  ];
  const training = new Set<View>([
    "daily", "recall", "review", "mistakes", "clinical",
    "listening", "reading", "image", "planner", "imagequiz",
  ]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-4">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{s.value}</p>
          </Card>
        ))}
      </div>

      {summary && (
        <Badge variant={summary.dailyDone ? "accent" : "outline"}>
          {summary.dailyDone ? labels.dailyDone : labels.dailyTodo}
        </Badge>
      )}

      <div>
        <h2 className="mb-3 text-base font-semibold tracking-tight">{labels.activities}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {activities.map(({ v, label, icon: Icon, badge }) => (
            <button
              key={v}
              type="button"
              onClick={() => onOpen(v)}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-start transition-shadow hover:shadow-md"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent-foreground ring-1 ring-accent/25">
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{label}</span>
                <span className="block text-xs text-muted-foreground">
                  {training.has(v) ? labels.start : labels.open}
                </span>
              </span>
              {typeof badge === "number" && badge > 0 && <Badge variant="accent">{badge}</Badge>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
