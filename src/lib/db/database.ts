import Dexie, { type Table } from "dexie";
import type {
  Task,
  OutboxEntry,
  Habit,
  HabitEntry,
  Goal,
  Milestone,
  JournalEntry,
  DomainEvent,
  FocusSession,
  GermanLessonProgress,
  GermanVocabProgress,
  GermanTestResult,
  GermanMistake,
  GermanNote,
  GermanLessonMaterial,
  FitnessWorkout,
  FitnessExercise,
  FitnessMeasurement,
  FitnessRecord,
  FitnessPhoto,
  FitnessCoreStatus,
  FitnessCoreLog,
  ScheduleActivity,
  ScheduleTemplate,
  ScheduleCategory,
  DentalItem,
  DentalCardReview,
  AiChallenge,
  AiLetter,
  AiEnergyLog,
  LearnAttempt,
  LearnMistake,
  LearnReviewItem,
  LearnDailyRecord,
  LearnStatSnapshot,
} from "./types";
import type { ImportedLessonRecord } from "@/lib/german/importSchema";

/**
 * MY WAY local database (IndexedDB via Dexie) — the local-first store.
 * The UI reads/writes here first, so the app works fully offline. A later
 * phase adds Supabase and flushes the `outbox` to it on reconnect.
 *
 * Schema upgrades are additive (new tables only), so existing user data is
 * preserved across versions.
 */
export class MaVieDatabase extends Dexie {
  tasks!: Table<Task, string>;
  outbox!: Table<OutboxEntry, string>;
  habits!: Table<Habit, string>;
  habitEntries!: Table<HabitEntry, string>;
  goals!: Table<Goal, string>;
  milestones!: Table<Milestone, string>;
  journal!: Table<JournalEntry, string>;
  events!: Table<DomainEvent, string>;
  focusSessions!: Table<FocusSession, string>;
  germanLessonProgress!: Table<GermanLessonProgress, string>;
  germanVocabProgress!: Table<GermanVocabProgress, string>;
  germanImportedLessons!: Table<ImportedLessonRecord, string>;
  germanTestResults!: Table<GermanTestResult, string>;
  germanMistakes!: Table<GermanMistake, string>;
  germanNotes!: Table<GermanNote, string>;
  germanLessonMaterials!: Table<GermanLessonMaterial, string>;
  fitnessWorkouts!: Table<FitnessWorkout, string>;
  fitnessExercises!: Table<FitnessExercise, string>;
  fitnessMeasurements!: Table<FitnessMeasurement, string>;
  fitnessRecords!: Table<FitnessRecord, string>;
  fitnessPhotos!: Table<FitnessPhoto, string>;
  fitnessCoreStatus!: Table<FitnessCoreStatus, string>;
  fitnessCoreLogs!: Table<FitnessCoreLog, string>;
  scheduleActivities!: Table<ScheduleActivity, string>;
  scheduleTemplates!: Table<ScheduleTemplate, string>;
  scheduleCategories!: Table<ScheduleCategory, string>;
  dentalItems!: Table<DentalItem, string>;
  dentalCardReviews!: Table<DentalCardReview, string>;
  aiChallenges!: Table<AiChallenge, string>;
  aiLetters!: Table<AiLetter, string>;
  aiEnergy!: Table<AiEnergyLog, string>;
  // Shared Learning Engine — isolated, additive (v14). See types.ts.
  learnAttempts!: Table<LearnAttempt, string>;
  learnMistakes!: Table<LearnMistake, string>;
  learnReviewItems!: Table<LearnReviewItem, string>;
  learnDaily!: Table<LearnDailyRecord, string>;
  learnStats!: Table<LearnStatSnapshot, string>;

  constructor() {
    super("mavie");

    // v1 — Planner tasks + sync outbox.
    this.version(1).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
    });

    // v2 — Habits, Goals, Journal.
    this.version(2).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
    });

    // v3 — Domain event log (unified History + future Achievements source).
    // Additive: only a new `events` store is introduced; existing data is kept.
    this.version(3).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
      events: "id, module, type, createdAt",
    });

    // v4 — Focus Mode sessions (Pomodoro). Additive: only a new store is added.
    this.version(4).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
      events: "id, module, type, createdAt",
      focusSessions: "id, date, createdAt, taskId",
    });

    // v5 — Deutsch Academy progress (lesson completion + vocab SRS state).
    // Additive: only two new stores are introduced; existing data is kept.
    this.version(5).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
      events: "id, module, type, createdAt",
      focusSessions: "id, date, createdAt, taskId",
      germanLessonProgress: "id, completed, updatedAt",
      germanVocabProgress: "id, box, due, updatedAt",
    });

    // v6 — Deutsch Academy content manager: imported (authorized) lesson packs.
    // Additive: only a new store is introduced; existing data is kept.
    this.version(6).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
      events: "id, module, type, createdAt",
      focusSessions: "id, date, createdAt, taskId",
      germanLessonProgress: "id, completed, updatedAt",
      germanVocabProgress: "id, box, due, updatedAt",
      germanImportedLessons: "id, bookId, unitId, updatedAt",
    });

    // v7 — Deutsch Academy learning system (D3): test/quiz/exam results,
    // mistake log, and sticky notes — all track-agnostic (keyed by lesson or
    // track id). Additive: only new stores are introduced; existing data kept.
    this.version(7).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
      events: "id, module, type, createdAt",
      focusSessions: "id, date, createdAt, taskId",
      germanLessonProgress: "id, completed, updatedAt",
      germanVocabProgress: "id, box, due, updatedAt",
      germanImportedLessons: "id, bookId, unitId, updatedAt",
      germanTestResults: "id, lessonId, kind, createdAt",
      germanMistakes: "id, lessonId, resolved, updatedAt",
      germanNotes: "id, scope, updatedAt",
    });

    // v8 — Deutsch Academy "Meine Lernmaterialien" (D4): personal learning
    // images attached per lesson, stored locally as data URLs. Additive: ONLY a
    // new `germanLessonMaterials` store is introduced; every v7 store and its
    // data are preserved untouched. The compound [lessonId+profileId] index
    // keeps each lesson's gallery isolated (and ready to bind to a real user in
    // S2 via profileId).
    this.version(8).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
      events: "id, module, type, createdAt",
      focusSessions: "id, date, createdAt, taskId",
      germanLessonProgress: "id, completed, updatedAt",
      germanVocabProgress: "id, box, due, updatedAt",
      germanImportedLessons: "id, bookId, unitId, updatedAt",
      germanTestResults: "id, lessonId, kind, createdAt",
      germanMistakes: "id, lessonId, resolved, updatedAt",
      germanNotes: "id, scope, updatedAt",
      germanLessonMaterials: "id, lessonId, profileId, createdAt, [lessonId+profileId]",
    });

    // v9 — Fitness section (workout planner + history/notes, exercise library,
    // body measurements, personal records, private progress photos, and the
    // Core & Spine Care subsection: status + session logs). Additive: ONLY new
    // fitness stores are introduced; every v8 store and its data are preserved.
    this.version(9).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
      events: "id, module, type, createdAt",
      focusSessions: "id, date, createdAt, taskId",
      germanLessonProgress: "id, completed, updatedAt",
      germanVocabProgress: "id, box, due, updatedAt",
      germanImportedLessons: "id, bookId, unitId, updatedAt",
      germanTestResults: "id, lessonId, kind, createdAt",
      germanMistakes: "id, lessonId, resolved, updatedAt",
      germanNotes: "id, scope, updatedAt",
      germanLessonMaterials: "id, lessonId, profileId, createdAt, [lessonId+profileId]",
      fitnessWorkouts: "id, profileId, date, [profileId+date], done, type",
      fitnessExercises: "id, profileId, name",
      fitnessMeasurements: "id, profileId, date, [profileId+date]",
      fitnessRecords: "id, profileId, exerciseName, date",
      fitnessPhotos: "id, profileId, date, createdAt, [profileId+date]",
      fitnessCoreStatus: "id, profileId, [profileId+exerciseKey]",
      fitnessCoreLogs: "id, profileId, exerciseKey, date, createdAt",
    });

    // v10 — My Schedule: activities (recurring occurrences materialized with a
    // shared seriesId), reusable day templates, and custom categories. Additive:
    // ONLY new schedule stores are introduced; every v9 store/data is preserved.
    this.version(10).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
      events: "id, module, type, createdAt",
      focusSessions: "id, date, createdAt, taskId",
      germanLessonProgress: "id, completed, updatedAt",
      germanVocabProgress: "id, box, due, updatedAt",
      germanImportedLessons: "id, bookId, unitId, updatedAt",
      germanTestResults: "id, lessonId, kind, createdAt",
      germanMistakes: "id, lessonId, resolved, updatedAt",
      germanNotes: "id, scope, updatedAt",
      germanLessonMaterials: "id, lessonId, profileId, createdAt, [lessonId+profileId]",
      fitnessWorkouts: "id, profileId, date, [profileId+date], done, type",
      fitnessExercises: "id, profileId, name",
      fitnessMeasurements: "id, profileId, date, [profileId+date]",
      fitnessRecords: "id, profileId, exerciseName, date",
      fitnessPhotos: "id, profileId, date, createdAt, [profileId+date]",
      fitnessCoreStatus: "id, profileId, [profileId+exerciseKey]",
      fitnessCoreLogs: "id, profileId, exerciseKey, date, createdAt",
      scheduleActivities: "id, profileId, date, [profileId+date], seriesId, status, categoryKey",
      scheduleTemplates: "id, profileId",
      scheduleCategories: "id, profileId",
    });

    // v11 — Dental Academy: one generic, section-tagged library store for all 13
    // content types (lessons, videos, notes, cases, references, protocols,
    // instruments, radiology, materials, mistakes, flashcards, treatment plans,
    // gallery). Additive: ONLY the new `dentalItems` store is introduced; every
    // v10 store and its data are preserved untouched. The [profileId+section]
    // index scopes each library; `favorite` and `openedAt` power the Favorites
    // and Continue-learning views.
    this.version(11).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
      events: "id, module, type, createdAt",
      focusSessions: "id, date, createdAt, taskId",
      germanLessonProgress: "id, completed, updatedAt",
      germanVocabProgress: "id, box, due, updatedAt",
      germanImportedLessons: "id, bookId, unitId, updatedAt",
      germanTestResults: "id, lessonId, kind, createdAt",
      germanMistakes: "id, lessonId, resolved, updatedAt",
      germanNotes: "id, scope, updatedAt",
      germanLessonMaterials: "id, lessonId, profileId, createdAt, [lessonId+profileId]",
      fitnessWorkouts: "id, profileId, date, [profileId+date], done, type",
      fitnessExercises: "id, profileId, name",
      fitnessMeasurements: "id, profileId, date, [profileId+date]",
      fitnessRecords: "id, profileId, exerciseName, date",
      fitnessPhotos: "id, profileId, date, createdAt, [profileId+date]",
      fitnessCoreStatus: "id, profileId, [profileId+exerciseKey]",
      fitnessCoreLogs: "id, profileId, exerciseKey, date, createdAt",
      scheduleActivities: "id, profileId, date, [profileId+date], seriesId, status, categoryKey",
      scheduleTemplates: "id, profileId",
      scheduleCategories: "id, profileId",
      dentalItems: "id, profileId, section, category, favorite, createdAt, updatedAt, openedAt, [profileId+section]",
    });

    // v12 — MY WAY AI: three small personal stores powering the AI section's
    // seven tools — 30-day challenges, future-self letters, and daily energy
    // logs. All read-only intelligence (priorities, briefings, coaching, time
    // allocation) is computed from EXISTING tasks/goals/habits/schedule, so no
    // extra store is needed for it. Additive: ONLY these three new stores are
    // introduced; every v11 store and its data are preserved untouched.
    this.version(12).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
      events: "id, module, type, createdAt",
      focusSessions: "id, date, createdAt, taskId",
      germanLessonProgress: "id, completed, updatedAt",
      germanVocabProgress: "id, box, due, updatedAt",
      germanImportedLessons: "id, bookId, unitId, updatedAt",
      germanTestResults: "id, lessonId, kind, createdAt",
      germanMistakes: "id, lessonId, resolved, updatedAt",
      germanNotes: "id, scope, updatedAt",
      germanLessonMaterials: "id, lessonId, profileId, createdAt, [lessonId+profileId]",
      fitnessWorkouts: "id, profileId, date, [profileId+date], done, type",
      fitnessExercises: "id, profileId, name",
      fitnessMeasurements: "id, profileId, date, [profileId+date]",
      fitnessRecords: "id, profileId, exerciseName, date",
      fitnessPhotos: "id, profileId, date, createdAt, [profileId+date]",
      fitnessCoreStatus: "id, profileId, [profileId+exerciseKey]",
      fitnessCoreLogs: "id, profileId, exerciseKey, date, createdAt",
      scheduleActivities: "id, profileId, date, [profileId+date], seriesId, status, categoryKey",
      scheduleTemplates: "id, profileId",
      scheduleCategories: "id, profileId",
      dentalItems: "id, profileId, section, category, favorite, createdAt, updatedAt, openedAt, [profileId+section]",
      aiChallenges: "id, profileId, status, startDate, updatedAt",
      aiLetters: "id, profileId, deliveryDate, updatedAt",
      aiEnergy: "id, profileId, date, [profileId+date], updatedAt",
    });

    // v13 — Dental flashcard spaced-repetition state. Additive: ONLY the new
    // `dentalCardReviews` store is introduced; every v12 store and its data are
    // preserved. One review record per flashcard item, scoped by
    // [profileId+itemId]; `due` drives the daily revision queue.
    this.version(13).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
      events: "id, module, type, createdAt",
      focusSessions: "id, date, createdAt, taskId",
      germanLessonProgress: "id, completed, updatedAt",
      germanVocabProgress: "id, box, due, updatedAt",
      germanImportedLessons: "id, bookId, unitId, updatedAt",
      germanTestResults: "id, lessonId, kind, createdAt",
      germanMistakes: "id, lessonId, resolved, updatedAt",
      germanNotes: "id, scope, updatedAt",
      germanLessonMaterials: "id, lessonId, profileId, createdAt, [lessonId+profileId]",
      fitnessWorkouts: "id, profileId, date, [profileId+date], done, type",
      fitnessExercises: "id, profileId, name",
      fitnessMeasurements: "id, profileId, date, [profileId+date]",
      fitnessRecords: "id, profileId, exerciseName, date",
      fitnessPhotos: "id, profileId, date, createdAt, [profileId+date]",
      fitnessCoreStatus: "id, profileId, [profileId+exerciseKey]",
      fitnessCoreLogs: "id, profileId, exerciseKey, date, createdAt",
      scheduleActivities: "id, profileId, date, [profileId+date], seriesId, status, categoryKey",
      scheduleTemplates: "id, profileId",
      scheduleCategories: "id, profileId",
      dentalItems: "id, profileId, section, category, favorite, createdAt, updatedAt, openedAt, [profileId+section]",
      aiChallenges: "id, profileId, status, startDate, updatedAt",
      aiLetters: "id, profileId, deliveryDate, updatedAt",
      aiEnergy: "id, profileId, date, [profileId+date], updatedAt",
      dentalCardReviews: "id, profileId, itemId, due, [profileId+itemId], updatedAt",
    });

    // v14 — Shared Learning Engine storage. ADDITIVE & ISOLATED: every v13
    // store and its data are preserved byte-for-byte (the block above is
    // copied verbatim), and ONLY five new, independent stores are introduced.
    // Nothing here touches academy content, progress, SRS or sync; the engine
    // writes only to these tables and reads the academies read-only.
    this.version(14).stores({
      tasks: "id, date, done, order, category, updatedAt",
      outbox: "id, entity, entityId, synced, createdAt",
      habits: "id, order, archived, updatedAt",
      habitEntries: "id, habitId, date, [habitId+date]",
      goals: "id, status, order, deadline, updatedAt",
      milestones: "id, goalId, order",
      journal: "id, date, mood, updatedAt",
      events: "id, module, type, createdAt",
      focusSessions: "id, date, createdAt, taskId",
      germanLessonProgress: "id, completed, updatedAt",
      germanVocabProgress: "id, box, due, updatedAt",
      germanImportedLessons: "id, bookId, unitId, updatedAt",
      germanTestResults: "id, lessonId, kind, createdAt",
      germanMistakes: "id, lessonId, resolved, updatedAt",
      germanNotes: "id, scope, updatedAt",
      germanLessonMaterials: "id, lessonId, profileId, createdAt, [lessonId+profileId]",
      fitnessWorkouts: "id, profileId, date, [profileId+date], done, type",
      fitnessExercises: "id, profileId, name",
      fitnessMeasurements: "id, profileId, date, [profileId+date]",
      fitnessRecords: "id, profileId, exerciseName, date",
      fitnessPhotos: "id, profileId, date, createdAt, [profileId+date]",
      fitnessCoreStatus: "id, profileId, [profileId+exerciseKey]",
      fitnessCoreLogs: "id, profileId, exerciseKey, date, createdAt",
      scheduleActivities: "id, profileId, date, [profileId+date], seriesId, status, categoryKey",
      scheduleTemplates: "id, profileId",
      scheduleCategories: "id, profileId",
      dentalItems: "id, profileId, section, category, favorite, createdAt, updatedAt, openedAt, [profileId+section]",
      aiChallenges: "id, profileId, status, startDate, updatedAt",
      aiLetters: "id, profileId, deliveryDate, updatedAt",
      aiEnergy: "id, profileId, date, [profileId+date], updatedAt",
      dentalCardReviews: "id, profileId, itemId, due, [profileId+itemId], updatedAt",
      // New, isolated Shared Learning Engine stores (primary key: id):
      learnAttempts: "id, profileId, domain, activity, createdAt, [profileId+domain]",
      learnMistakes: "id, profileId, domain, reviewState, updatedAt, [profileId+domain]",
      learnReviewItems: "id, profileId, domain, due, updatedAt, [profileId+domain]",
      learnDaily: "id, profileId, domain, date, [profileId+domain]",
      learnStats: "id, profileId, domain, periodKey, [profileId+domain]",
    });
  }
}

export const db = new MaVieDatabase();
