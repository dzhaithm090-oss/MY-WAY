/**
 * Domain types for MY WAY's local-first data layer.
 * Storage-agnostic: the same shapes will sync to Supabase later.
 * Booleans that need indexing are stored as 0 | 1 (IndexedDB can't index bool).
 */

export type TaskCategory =
  | "general"
  | "german"
  | "dentistry"
  | "fitness"
  | "habits"
  | "journal"
  | "personal";

export const TASK_CATEGORIES: TaskCategory[] = [
  "general",
  "german",
  "dentistry",
  "fitness",
  "habits",
  "journal",
  "personal",
];

/* ------------------------------- Tasks -------------------------------- */

export interface Task {
  id: string;
  title: string;
  notes?: string;
  done: boolean;
  category: TaskCategory;
  date: string; // local YYYY-MM-DD
  time?: string; // HH:MM
  order: number;
  createdAt: string;
  updatedAt: string;
}

/* ------------------------------ Habits -------------------------------- */

export type HabitPolarity = "good" | "bad";

export interface Habit {
  id: string;
  name: string;
  category: TaskCategory;
  polarity: HabitPolarity;
  /** Target check-ins per week (1-7), for consistency stats. */
  targetPerWeek: number;
  order: number;
  archived: 0 | 1;
  createdAt: string;
  updatedAt: string;
}

export interface HabitEntry {
  id: string;
  habitId: string;
  date: string; // local YYYY-MM-DD
  done: 0 | 1;
  createdAt: string;
}

/* ------------------------------- Goals -------------------------------- */

export type GoalStatus = "active" | "completed" | "archived";

export interface Goal {
  id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  deadline?: string; // YYYY-MM-DD
  status: GoalStatus;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  goalId: string;
  title: string;
  done: boolean;
  order: number;
  createdAt: string;
}

/* ------------------------------ Journal ------------------------------- */

/** 1 = awful … 5 = great. */
export type Mood = 1 | 2 | 3 | 4 | 5;

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  title?: string;
  body: string;
  mood: Mood;
  createdAt: string;
  updatedAt: string;
}

/* ------------------------------- Outbox ------------------------------- */

export type OutboxOp = "create" | "update" | "delete";

/** Entities that participate in sync. */
export type SyncEntity =
  | "task"
  | "habit"
  | "habitEntry"
  | "goal"
  | "milestone"
  | "journal"
  | "focus"
  | "germanLesson"
  | "germanVocab"
  | "germanContent"
  | "germanTest"
  | "germanMistake"
  | "germanNote"
  | "germanMaterial"
  | "fitnessWorkout"
  | "fitnessExercise"
  | "fitnessMeasurement"
  | "fitnessRecord"
  | "fitnessPhoto"
  | "fitnessCoreStatus"
  | "fitnessCoreLog"
  | "scheduleActivity"
  | "scheduleTemplate"
  | "scheduleCategory"
  | "dentalItem"
  | "dentalCardReview"
  | "aiChallenge"
  | "aiLetter"
  | "aiEnergy"
  | "event";

export interface OutboxEntry {
  id: string;
  entity: SyncEntity;
  entityId: string;
  op: OutboxOp;
  payload: unknown;
  createdAt: string;
  synced: 0 | 1;
}

/* --------------------------- Domain events ---------------------------- */

/**
 * Modules that emit domain events. This is the single source feeding the
 * unified History timeline and, later, the Achievements engine. The union is
 * extended additively as new modules (Focus, German, Dental, Fitness) ship.
 */
export type EventModule =
  | "planner"
  | "habits"
  | "goals"
  | "journal"
  | "focus"
  | "german"
  | "dentistry"
  | "fitness";

/** Meaningful, achievement-worthy user actions recorded for History. */
export type DomainEventType =
  | "task.completed"
  | "habit.checked"
  | "goal.completed"
  | "milestone.completed"
  | "journal.created"
  | "focus.completed"
  | "german.lessonCompleted"
  | "german.testCompleted";

export interface DomainEvent {
  id: string;
  module: EventModule;
  type: DomainEventType;
  /** The source entity (task / habit / goal / …) this event is about. */
  entityId: string;
  /** Snapshot of the entity's own text (user content, shown verbatim). */
  title: string;
  createdAt: string; // ISO timestamp
}

/* --------------------------- Focus sessions --------------------------- */

export type FocusPhase = "focus" | "shortBreak" | "longBreak";

/** A completed focus phase, logged for stats and the achievements engine. */
export interface FocusSession {
  id: string;
  /** Local day of the session start, YYYY-MM-DD, for daily stats. */
  date: string;
  startedAt: string; // ISO
  endedAt: string; // ISO
  /** Planned focus length in minutes. */
  minutes: number;
  /** Optional link to the Planner task worked on. */
  taskId?: string;
  taskTitle?: string;
  createdAt: string;
}

/* --------------------------- Deutsch Academy -------------------------- */

/** Per-lesson completion progress (id = lesson id from the content catalog). */
export interface GermanLessonProgress {
  id: string;
  completed: 0 | 1;
  completedAt?: string; // ISO, when it last became completed
  updatedAt: string;
}

/** Spaced-repetition state for one vocabulary card (id = vocab id). */
export interface GermanVocabProgress {
  id: string;
  /** Leitner box, 1..5. */
  box: number;
  /** Next due day, YYYY-MM-DD. */
  due: string;
  /** Total reviews and lapses, for stats. */
  reps: number;
  lapses: number;
  lastReviewed?: string; // ISO
  updatedAt: string;
}

/* ------------------- Deutsch Academy — learning (D3) ------------------ */

/** What produced a score — track-agnostic (any lesson, any track). */
export type GermanTestKind = "uebung" | "quiz" | "test" | "exam";

/** A persisted score for a lesson's exercises / test / quiz / exam. */
export interface GermanTestResult {
  id: string;
  lessonId: string;
  kind: GermanTestKind;
  score: number;
  total: number;
  /** Seconds taken (exam/timed modes); omitted for untimed practice. */
  durationSec?: number;
  createdAt: string; // ISO
}

/** A single wrong answer, logged so it can be reviewed until mastered. */
export interface GermanMistake {
  id: string; // stable: `${lessonId}:${itemId}`
  lessonId: string;
  itemId: string;
  /** The German prompt/question the learner got wrong. */
  promptDe: string;
  givenAnswer: string;
  correctAnswer: string;
  resolved: 0 | 1;
  /** How many times it has since been answered correctly in review. */
  clearedCount: number;
  createdAt: string;
  updatedAt: string;
}

/** A free-text sticky note scoped to a lesson or a track. */
export interface GermanNote {
  id: string;
  /** Lesson id or track/book id the note belongs to. */
  scope: string;
  text: string;
  createdAt: string;
  updatedAt: string;
}

/** The category of a personal learning image. */
export type GermanMaterialKind =
  | "handwritten" // handwritten summary
  | "bookPage" // photo of a Momente book page
  | "diagram" // educational diagram
  | "web" // image saved from the internet
  | "other";

/**
 * A personal learning image a learner attaches to one lesson (D4).
 * Local-first: the bytes live in IndexedDB as a data URL. Bound to the exact
 * lesson id and — until S2 adds real auth — to a per-device local profile id;
 * the `profileId` field is where the authenticated user id attaches later.
 */
export interface GermanLessonMaterial {
  id: string;
  /** Exact lesson id the image belongs to; never mixed across lessons. */
  lessonId: string;
  /** Local profile id now; the authenticated user id in S2. */
  profileId: string;
  kind: GermanMaterialKind;
  /** The image encoded as a data URL (stored locally). */
  dataUrl: string;
  /** Source MIME type, e.g. "image/png". */
  mimeType: string;
  /** Optional caption / title. */
  caption?: string;
  /** Original file name, when added from a file. */
  fileName?: string;
  createdAt: string;
  updatedAt: string;
}

/* -------------------------------- Fitness ----------------------------- */

/** A day in a weekly plan is either a training day or a rest day. */
export type FitnessDayType = "train" | "rest";

/** One exercise inside a workout (embedded; sets/reps/weight optional). */
export interface WorkoutExercise {
  id: string;
  name: string;
  sets?: number;
  reps?: number;
  weight?: number; // kg
}

/**
 * A single workout / planned day. The weekly planner, history, workout notes
 * and weekly activity are all derived from these dated records.
 */
export interface FitnessWorkout {
  id: string;
  profileId: string;
  date: string; // YYYY-MM-DD
  weekday: number; // 0 = Sunday … 6 = Saturday
  title: string;
  type: FitnessDayType;
  muscleGroups: string[]; // muscle-group keys
  exercises: WorkoutExercise[];
  done: 0 | 1;
  completedAt?: string;
  /** Workout note + energy/performance (feature E). */
  note?: string;
  energy?: number; // 1..5
  performance?: string;
  createdAt: string;
  updatedAt: string;
}

/** A custom exercise in the user's library. */
export interface FitnessExercise {
  id: string;
  profileId: string;
  name: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  instructions?: string;
  custom: 0 | 1;
  createdAt: string;
  updatedAt: string;
}

/** A dated set of body measurements (any field optional). */
export interface FitnessMeasurement {
  id: string;
  profileId: string;
  date: string; // YYYY-MM-DD
  weight?: number; // kg
  waist?: number; // cm
  chest?: number;
  arms?: number;
  thighs?: number;
  hips?: number;
  createdAt: string;
  updatedAt: string;
}

/** A personal record (max lift) for one exercise on one date. */
export interface FitnessRecord {
  id: string;
  profileId: string;
  exerciseName: string;
  weight: number; // kg
  reps: number;
  date: string; // YYYY-MM-DD
  createdAt: string;
}

/**
 * A private progress photo (feature H). Stored locally as a data URL, bound to
 * the local profile id; never exposed publicly. Mirrors the German materials
 * model so its handling is proven and portable to S2 auth via `profileId`.
 */
export interface FitnessPhoto {
  id: string;
  profileId: string;
  date: string; // YYYY-MM-DD the photo represents
  dataUrl: string;
  mimeType: string;
  caption?: string;
  fileName?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Clinical status a user (after their clinician's review) assigns to a
 * core/spine candidate exercise. NEVER set automatically by the app.
 */
export type CoreStatus = "none" | "approved" | "modify" | "excluded";

export interface FitnessCoreStatus {
  id: string; // `${profileId}:${exerciseKey}`
  profileId: string;
  exerciseKey: string;
  status: CoreStatus;
  updatedAt: string;
}

/** A logged core/spine session with pain & neurological symptoms (safety). */
export interface FitnessCoreLog {
  id: string;
  profileId: string;
  exerciseKey: string;
  date: string; // YYYY-MM-DD
  sets?: number;
  reps?: number;
  durationSec?: number;
  painBefore?: number; // 0..10
  painAfter?: number; // 0..10
  neuroBefore?: string; // numbness / tingling / radiating pain notes
  neuroAfter?: string;
  note?: string;
  createdAt: string;
}

/* ------------------------------ My Schedule --------------------------- */

export type SchedulePriority = "low" | "medium" | "high";

export type ScheduleStatus = "planned" | "inProgress" | "completed" | "postponed" | "cancelled";

export type ScheduleRecurrenceFreq = "none" | "daily" | "weekly" | "weekdays" | "custom";

/**
 * A single schedule activity. Recurring activities are MATERIALIZED as one row
 * per occurrence sharing a `seriesId`, which keeps calendar queries simple and
 * makes "edit/delete this one vs the whole series" a straightforward filter,
 * and prevents duplicate rows/reminders.
 */
export interface ScheduleActivity {
  id: string;
  profileId: string;
  title: string;
  /** Predefined category key, or `custom:<categoryId>` for user categories. */
  categoryKey: string;
  subcategory?: string;
  date: string; // YYYY-MM-DD (local, Africa/Algiers wall-clock)
  start: string; // HH:MM
  end?: string; // HH:MM
  location?: string;
  description?: string;
  notes?: string;
  priority: SchedulePriority;
  status: ScheduleStatus;
  /** Optional custom color (hex), overrides the category color. */
  color?: string;
  /** Optional related goal/project id or free label. */
  goalId?: string;
  reminderEnabled: 0 | 1;
  /** Minutes before `start` to remind (0 = at activity time). */
  reminderMinutes?: number;
  /** Groups occurrences of one recurring series. */
  seriesId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ScheduleTemplateItem {
  title: string;
  categoryKey: string;
  start: string; // HH:MM
  end?: string;
  priority?: SchedulePriority;
  color?: string;
}

/** A reusable day template (built-ins live in code; these are user-saved). */
export interface ScheduleTemplate {
  id: string;
  profileId: string;
  name: string;
  items: ScheduleTemplateItem[];
  createdAt: string;
  updatedAt: string;
}

/** A user-created custom category (predefined ones live in code). */
export interface ScheduleCategory {
  id: string;
  profileId: string;
  name: string;
  color: string; // hex
  createdAt: string;
  updatedAt: string;
}

/* ------------------------------ Dental Academy ------------------------------ */

/** The 13 content libraries of the Dental Academy (Favorites is a view, not a store). */
export type DentalSection =
  | "lessons"
  | "videos"
  | "notes"
  | "cases"
  | "references"
  | "protocols"
  | "instruments"
  | "radiology"
  | "materials"
  | "mistakes"
  | "flashcards"
  | "treatment"
  | "gallery"
  | "pharma";

/** Dental specialty taxonomy (stable keys; labels live in the dictionaries). */
export type DentalCategory =
  | "endodontie"
  | "prothese-fixe"
  | "prothese-amovible"
  | "dentisterie-conservatrice"
  | "parodontologie"
  | "implantologie"
  | "chirurgie-orale"
  | "orthodontie"
  | "pedodontie"
  | "pathologie-buccale"
  | "occlusodontie"
  | "imagerie-radiologie";

/** One attached file or image, stored inline as a data URL (like fitness photos). */
export interface DentalFile {
  id: string;
  name: string;
  mimeType: string;
  dataUrl: string;
  size: number;
}

/**
 * One item in any Dental Academy library. A single generic store keyed by
 * `section` keeps the whole feature additive and sync-friendly: section-specific
 * text lives in `fields`, attachments in `files`, external resources in `links`.
 * `openedAt` powers "Continue learning"; `favorite` powers the Favorites view.
 */
export interface DentalItem {
  id: string;
  profileId: string;
  section: DentalSection;
  title: string;
  category?: DentalCategory;
  fields: Record<string, string>;
  files: DentalFile[];
  links: string[];
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
  openedAt?: string;
}

/** Spaced-repetition state for one flashcard item (SM-2-lite). One per card. */
export interface DentalCardReview {
  id: string;
  profileId: string;
  itemId: string; // the flashcard DentalItem.id
  due: string; // YYYY-MM-DD — next review date
  interval: number; // days until next review
  ease: number; // ease factor, clamped [1.3, 3.0]
  reps: number; // successful reviews in a row
  lapses: number; // times rated "again"
  lastRated?: string; // YYYY-MM-DD of last review
  createdAt: string;
  updatedAt: string;
}

/* ------------------------------- MY WAY AI ------------------------------- */

export type ChallengeStatus = "active" | "paused" | "completed" | "abandoned";

/** A user-defined 30-day challenge; `done` holds the completed day keys. */
export interface AiChallenge {
  id: string;
  profileId: string;
  title: string;
  objective?: string;
  dailyActivity: string;
  startDate: string; // YYYY-MM-DD
  durationDays: number; // typically 30
  status: ChallengeStatus;
  done: string[]; // completed date keys (YYYY-MM-DD)
  createdAt: string;
  updatedAt: string;
}

/** A letter to the user's future self, revealed on/after its delivery date. */
export interface AiLetter {
  id: string;
  profileId: string;
  title: string;
  body: string;
  deliveryDate: string; // YYYY-MM-DD
  createdAt: string;
  updatedAt: string;
}

export type EnergyLevel = "low" | "medium" | "high";

/** One energy reading per day (one record per [profileId+date]). */
export interface AiEnergyLog {
  id: string;
  profileId: string;
  date: string; // YYYY-MM-DD
  level: EnergyLevel;
  createdAt: string;
  updatedAt: string;
}

/* ===================================================================== */
/* Shared Learning Engine — ADDITIVE & ISOLATED (Phase 0).               */
/*                                                                       */
/* These records are the ONLY place the new learning features write.     */
/* They never replace or reference-by-foreign-key the existing academy   */
/* tables (germanLessonProgress / germanVocabProgress / germanTestResult */
/* / germanMistake / dentalItems / dentalCardReviews …): those stay the  */
/* source of truth and are read-only to the engine. Every record carries */
/* a `domain` so German and Dental data never mix, and `sourceId` is an  */
/* OPTIONAL, read-only pointer into static academy content (never a      */
/* write target). None of these are added to `SyncEntity`/outbox: the    */
/* engine's storage is deliberately local-only and isolated from the     */
/* existing Supabase sync in Phase 0.                                    */
/* ===================================================================== */

/** The two independent learning domains. Never merged into one list. */
export type LearnDomain = "german" | "dental";

/** A single attempt the learner made in a new learning activity. */
export interface LearnAttempt {
  id: string;
  profileId: string;
  domain: LearnDomain;
  /** Activity kind, e.g. "activeRecall" | "dailyChallenge" | "clinicalCase". */
  activity: string;
  /** Optional read-only pointer into existing academy content. */
  sourceId?: string;
  correct: 0 | 1;
  score?: number;
  total?: number;
  /** Free-form per-activity detail (answers, timings…). Opaque to storage. */
  detail?: unknown;
  createdAt: string;
}

/** A NEW mistake record, independent from the existing `germanMistakes`. */
export interface LearnMistake {
  id: string;
  profileId: string;
  domain: LearnDomain;
  sourceId?: string;
  question: string;
  given: string;
  correct: string;
  explanation?: string;
  reviewState: "open" | "learning" | "mastered";
  timesWrong: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * An ADDITIVE spaced-repetition item for new engine content only. It does NOT
 * touch the existing German Leitner SRS (`germanVocabProgress`) or the dental
 * `dentalCardReviews` scheduler — those keep running unchanged.
 */
export interface LearnReviewItem {
  id: string;
  profileId: string;
  domain: LearnDomain;
  sourceId: string;
  box: number; // Leitner-style, separate from the existing SRS systems
  interval: number; // days
  ease: number;
  due: string; // YYYY-MM-DD
  reps: number;
  lapses: number;
  lastReviewed?: string; // ISO
  createdAt: string;
  updatedAt: string;
}

/** One day's Daily Challenge result (one record per domain+date). */
export interface LearnDailyRecord {
  id: string; // `${domain}:${date}`
  profileId: string;
  domain: LearnDomain;
  date: string; // YYYY-MM-DD
  score: number;
  total: number;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

/** A cached analytics snapshot for Study Battle / progress (per period). */
export interface LearnStatSnapshot {
  id: string; // `${domain}:${periodKey}`
  profileId: string;
  domain: LearnDomain;
  periodKey: string; // e.g. ISO week "2026-W51"
  metrics: Record<string, number>;
  createdAt: string;
  updatedAt: string;
}
