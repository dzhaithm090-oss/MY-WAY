// MyWayWidgets.swift — MY WAY native iOS widgets (WidgetKit + SwiftUI).
//
// IMPORTANT: This is source code to be built on macOS with Xcode. It is NOT
// built, signed or tested in the environment where it was generated. Follow
// native/ios/README.md to add it to an Xcode Widget Extension target with the
// App Group entitlement. It reads the snapshot the web app publishes via the
// WidgetBridge Capacitor plugin (see WidgetBridgePlugin.swift); it NEVER
// fabricates data — when the snapshot is missing it shows a neutral state.
//
// Covered here: Small launcher, several Medium widgets, Large dashboards, and
// Lock Screen (accessory) widgets. Remaining Medium/Large variants follow the
// exact same pattern over the already-available snapshot fields (see README).
// Sleep is intentionally omitted: the web app has no sleep data source yet.

import WidgetKit
import SwiftUI

// MARK: - Snapshot model (mirrors the web contract myway.widget/v1)

struct WidgetSnapshot: Codable {
    struct Daily: Codable {
        var progress = 0, tasksDone = 0, tasksRemaining = 0, tasksTotal = 0, habitsDone = 0, habitsTotal = 0
    }
    struct Habits: Codable { var doneToday = 0, total = 0, bestStreak = 0 }
    struct Goal: Codable { var title = ""; var progress = 0 }
    struct Goals: Codable { var active = 0; var items: [Goal] = [] }
    struct Planner: Codable { var total = 0, done = 0, remaining = 0; var nextTitle: String?; var nextTime: String? }
    struct German: Codable { var attempts = 0, accuracy = 0, due = 0; var dailyDone = false }
    struct Dental: Codable { var attempts = 0, accuracy = 0, due = 0 }
    struct Achievements: Codable { var points = 0, level = 0 }
    struct Weekly: Codable { var key = ""; var current = 0, target = 0, percent = 0 }
    struct Journal: Codable { var journaledToday = false }

    var schema = "myway.widget/v1"
    var generatedAt = ""
    var locale = "ar"
    var daily = Daily()
    var habits = Habits()
    var goals = Goals()
    var planner = Planner()
    var german = German()
    var dental = Dental()
    var achievements = Achievements()
    var weekly: [Weekly] = []
    var journal = Journal()
    var motivation = ""

    static let placeholder = WidgetSnapshot()
}

// MARK: - Shared App Group store

/// Resolves the effective App Group id at runtime.
///
/// A PAID Apple Developer account keeps the declared id (`group.com.myway.app`).
/// A FREE Apple ID via AltStore/SideStore CANNOT use that id: the sideloader
/// re-signs the app and rewrites every App Group to a team-unique id, then
/// writes the effective id(s) into each target's Info.plist under `ALTAppGroups`.
/// Reading that key here (instead of hardcoding) is what makes the widget read
/// real data on a FREE, no-Mac install. The host app's bridge resolves it the
/// same way, so both write/read the same suite.
enum AppGroup {
    static let declared = "group.com.myway.app"
    static func resolve() -> String {
        if let groups = Bundle.main.object(forInfoDictionaryKey: "ALTAppGroups") as? [String],
           let first = groups.first, !first.isEmpty {
            return first
        }
        return declared
    }
}

enum SnapshotStore {
    static let key = "myway.widget.snapshot"

    static func load() -> WidgetSnapshot {
        guard
            let raw = UserDefaults(suiteName: AppGroup.resolve())?.string(forKey: key),
            let data = raw.data(using: .utf8),
            let snap = try? JSONDecoder().decode(WidgetSnapshot.self, from: data)
        else { return .placeholder }
        return snap
    }
}

// MARK: - Localised chrome labels (widget-side; Western digits always)

enum L {
    static func t(_ locale: String, _ ar: String, _ fr: String, _ en: String) -> String {
        switch locale { case "fr": return fr; case "en": return en; default: return ar }
    }
}

// MARK: - Design system (premium glassmorphism, blue/purple)

enum MW {
    static let blue = Color(red: 0.22, green: 0.40, blue: 0.96)
    static let purple = Color(red: 0.49, green: 0.31, blue: 0.96)

    static var gradient: LinearGradient {
        LinearGradient(colors: [blue, purple], startPoint: .topLeading, endPoint: .bottomTrailing)
    }

    /// Soft translucent "glass" panel.
    struct Glass: ViewModifier {
        func body(content: Content) -> some View {
            content
                .padding(12)
                .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 18, style: .continuous))
                .overlay(RoundedRectangle(cornerRadius: 18, style: .continuous).strokeBorder(.white.opacity(0.18)))
        }
    }
}

extension View {
    func mwGlass() -> some View { modifier(MW.Glass()) }
    /// Gradient backdrop used by home-screen widgets.
    func mwBackground() -> some View {
        containerBackground(for: .widget) { MW.gradient }
    }
}

// MARK: - Reusable pieces

struct Ring: View {
    var value: Int // 0..100
    var label: String
    var body: some View {
        ZStack {
            Circle().stroke(.white.opacity(0.25), lineWidth: 8)
            Circle()
                .trim(from: 0, to: CGFloat(min(max(value, 0), 100)) / 100)
                .stroke(.white, style: StrokeStyle(lineWidth: 8, lineCap: .round))
                .rotationEffect(.degrees(-90))
            VStack(spacing: 0) {
                Text("\(value)%").font(.system(size: 18, weight: .bold, design: .rounded))
                Text(label).font(.system(size: 9)).opacity(0.85)
            }
        }
        .foregroundStyle(.white)
    }
}

struct Stat: View {
    var value: String, caption: String, system: String
    var body: some View {
        VStack(alignment: .leading, spacing: 2) {
            Image(systemName: system).font(.system(size: 13, weight: .semibold)).opacity(0.9)
            Text(value).font(.system(size: 20, weight: .bold, design: .rounded))
            Text(caption).font(.system(size: 10)).opacity(0.85).lineLimit(1)
        }
        .foregroundStyle(.white)
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

// MARK: - Timeline provider

struct SnapshotEntry: TimelineEntry { let date: Date; let snap: WidgetSnapshot }

struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> SnapshotEntry { SnapshotEntry(date: .now, snap: .placeholder) }
    func getSnapshot(in context: Context, completion: @escaping (SnapshotEntry) -> Void) {
        completion(SnapshotEntry(date: .now, snap: SnapshotStore.load()))
    }
    func getTimeline(in context: Context, completion: @escaping (Timeline<SnapshotEntry>) -> Void) {
        let entry = SnapshotEntry(date: .now, snap: SnapshotStore.load())
        // Refreshed when the app republishes (WidgetCenter.reloadAllTimelines); this
        // cadence is just a safety net within iOS budget.
        completion(Timeline(entries: [entry], policy: .after(Date().addingTimeInterval(1800))))
    }
}

// MARK: - SMALL: app launcher only (no stats)

struct LauncherWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayLauncher", provider: Provider()) { _ in
            VStack(spacing: 8) {
                Image(systemName: "sparkles").font(.system(size: 30, weight: .bold)).foregroundStyle(.white)
                Text("MY WAY").font(.system(size: 15, weight: .heavy, design: .rounded)).foregroundStyle(.white)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .mwBackground()
            .widgetURL(URL(string: "myway://home"))
        }
        .configurationDisplayName("MY WAY")
        .description("Ouvrir MY WAY")
        .supportedFamilies([.systemSmall])
    }
}

// MARK: - MEDIUM widgets

struct DailyProgressWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayDailyProgress", provider: Provider()) { e in
            let s = e.snap
            HStack(spacing: 16) {
                Ring(value: s.daily.progress, label: L.t(s.locale, "اليوم", "Jour", "Today")).frame(width: 84, height: 84)
                VStack(alignment: .leading, spacing: 8) {
                    Stat(value: "\(s.daily.tasksDone)/\(s.daily.tasksTotal)",
                         caption: L.t(s.locale, "المهام", "Tâches", "Tasks"), system: "checklist")
                    Stat(value: "\(s.daily.habitsDone)/\(s.daily.habitsTotal)",
                         caption: L.t(s.locale, "العادات", "Habitudes", "Habits"), system: "repeat")
                }
            }
            .padding(16).frame(maxWidth: .infinity, maxHeight: .infinity)
            .mwBackground().widgetURL(URL(string: "myway://tasks"))
        }
        .configurationDisplayName(L.t("fr", "تقدّم اليوم", "Progrès du jour", "Daily Progress"))
        .description("Daily Progress")
        .supportedFamilies([.systemMedium])
    }
}

struct GoalsWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayGoals", provider: Provider()) { e in
            let s = e.snap
            VStack(alignment: .leading, spacing: 8) {
                Label(L.t(s.locale, "أهدافي", "Mes objectifs", "My Goals"),
                      systemImage: "target").font(.system(size: 13, weight: .bold)).foregroundStyle(.white)
                if s.goals.items.isEmpty {
                    Text(L.t(s.locale, "لا أهداف بعد", "Aucun objectif", "No goals yet"))
                        .font(.system(size: 12)).foregroundStyle(.white.opacity(0.85))
                } else {
                    ForEach(Array(s.goals.items.prefix(3).enumerated()), id: \.offset) { _, g in
                        VStack(alignment: .leading, spacing: 3) {
                            Text(g.title).font(.system(size: 12, weight: .semibold)).foregroundStyle(.white).lineLimit(1)
                            ProgressView(value: Double(g.progress) / 100).tint(.white)
                        }
                    }
                }
            }
            .padding(16).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
            .mwBackground().widgetURL(URL(string: "myway://goals"))
        }
        .configurationDisplayName("My Goals").description("My Goals").supportedFamilies([.systemMedium])
    }
}

struct LearningWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayLearning", provider: Provider()) { e in
            let s = e.snap
            HStack(spacing: 12) {
                academy(title: L.t(s.locale, "الألمانية", "Allemand", "German"),
                        accuracy: s.german.accuracy, due: s.german.due, icon: "character.book.closed", url: "myway://german", locale: s.locale)
                academy(title: L.t(s.locale, "الأسنان", "Dentaire", "Dental"),
                        accuracy: s.dental.accuracy, due: s.dental.due, icon: "cross.case", url: "myway://dental", locale: s.locale)
            }
            .padding(14).frame(maxWidth: .infinity, maxHeight: .infinity).mwBackground()
        }
        .configurationDisplayName("Learning").description("Academies").supportedFamilies([.systemMedium])
    }
    func academy(title: String, accuracy: Int, due: Int, icon: String, url: String, locale: String) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            Label(title, systemImage: icon).font(.system(size: 12, weight: .bold))
            Text("\(accuracy)%").font(.system(size: 22, weight: .bold, design: .rounded))
            Text("\(due) " + L.t(locale, "للمراجعة", "à réviser", "due")).font(.system(size: 10)).opacity(0.85)
        }
        .foregroundStyle(.white).frame(maxWidth: .infinity, alignment: .leading)
        .mwGlass()
    }
}

struct AchievementsWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayAchievements", provider: Provider()) { e in
            let s = e.snap
            HStack(spacing: 16) {
                VStack { Image(systemName: "trophy.fill").font(.system(size: 26))
                    Text(L.t(s.locale, "المستوى", "Niveau", "Level") + " \(s.achievements.level)").font(.system(size: 11, weight: .semibold)) }
                Divider().overlay(.white.opacity(0.3))
                Stat(value: "\(s.achievements.points)", caption: L.t(s.locale, "نقطة", "points", "points"), system: "star.fill")
            }
            .foregroundStyle(.white).padding(16).frame(maxWidth: .infinity, maxHeight: .infinity)
            .mwBackground().widgetURL(URL(string: "myway://analytics"))
        }
        .configurationDisplayName("Achievements").description("Points & level").supportedFamilies([.systemMedium])
    }
}

struct MotivationWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayMotivation", provider: Provider()) { e in
            VStack(alignment: .leading, spacing: 8) {
                Image(systemName: "quote.opening").font(.system(size: 18)).opacity(0.8)
                Text(e.snap.motivation).font(.system(size: 15, weight: .semibold, design: .rounded)).lineLimit(4)
            }
            .foregroundStyle(.white).padding(16).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
            .mwBackground().widgetURL(URL(string: "myway://home"))
        }
        .configurationDisplayName("Daily Motivation").description("Daily Motivation").supportedFamilies([.systemMedium])
    }
}

// MARK: - LARGE: dashboard

struct DashboardWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayDashboard", provider: Provider()) { e in
            let s = e.snap
            VStack(spacing: 14) {
                HStack {
                    Text("MY WAY").font(.system(size: 14, weight: .heavy, design: .rounded))
                    Spacer()
                    Text(L.t(s.locale, "المستوى", "Niv.", "Lvl") + " \(s.achievements.level) · \(s.achievements.points)")
                        .font(.system(size: 12, weight: .semibold))
                }.foregroundStyle(.white)
                HStack(spacing: 14) {
                    Ring(value: s.daily.progress, label: L.t(s.locale, "اليوم", "Jour", "Today")).frame(width: 88, height: 88)
                    VStack(spacing: 10) {
                        HStack(spacing: 10) {
                            Stat(value: "\(s.daily.tasksRemaining)", caption: L.t(s.locale, "مهام متبقية", "Tâches rest.", "Tasks left"), system: "checklist")
                            Stat(value: "\(s.habits.doneToday)/\(s.habits.total)", caption: L.t(s.locale, "العادات", "Habitudes", "Habits"), system: "repeat")
                        }
                        HStack(spacing: 10) {
                            Stat(value: "\(s.goals.active)", caption: L.t(s.locale, "أهداف", "Objectifs", "Goals"), system: "target")
                            Stat(value: "\(s.german.due + s.dental.due)", caption: L.t(s.locale, "للمراجعة", "à réviser", "reviews"), system: "brain.head.profile")
                        }
                    }
                }
            }
            .padding(18).frame(maxWidth: .infinity, maxHeight: .infinity).mwBackground().widgetURL(URL(string: "myway://home"))
        }
        .configurationDisplayName("MY WAY Dashboard").description("Overview").supportedFamilies([.systemLarge])
    }
}

struct QuickAccessWidget: Widget {
    private let links: [(String, String, String, String, String)] = [
        ("target", "myway://goals", "أهداف", "Objectifs", "Goals"),
        ("checklist", "myway://tasks", "مهام", "Tâches", "Tasks"),
        ("repeat", "myway://habits", "عادات", "Habitudes", "Habits"),
        ("book", "myway://journal", "يوميات", "Journal", "Journal"),
        ("calendar", "myway://routines", "روتين", "Routine", "Routine"),
        ("chart.bar", "myway://analytics", "تحليلات", "Stats", "Stats"),
        ("character.book.closed", "myway://german", "ألمانية", "Allemand", "German"),
        ("cross.case", "myway://dental", "أسنان", "Dentaire", "Dental"),
        ("sparkles", "myway://ai", "مساعد", "Assistant", "AI"),
    ]
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayQuickAccess", provider: Provider()) { e in
            let s = e.snap
            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 10), count: 3), spacing: 10) {
                ForEach(Array(links.enumerated()), id: \.offset) { _, link in
                    Link(destination: URL(string: link.1)!) {
                        VStack(spacing: 6) {
                            Image(systemName: link.0).font(.system(size: 20, weight: .semibold))
                            Text(L.t(s.locale, link.2, link.3, link.4)).font(.system(size: 10, weight: .medium)).lineLimit(1)
                        }
                        .foregroundStyle(.white).frame(maxWidth: .infinity).mwGlass()
                    }
                }
            }
            .padding(14).frame(maxWidth: .infinity, maxHeight: .infinity).mwBackground()
        }
        .configurationDisplayName("Quick Access").description("Shortcuts").supportedFamilies([.systemLarge])
    }
}

// MARK: - MEDIUM widgets (remaining variants)

struct HabitsWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayHabits", provider: Provider()) { e in
            let s = e.snap
            HStack(spacing: 16) {
                Ring(value: s.habits.total > 0 ? Int(Double(s.habits.doneToday) / Double(s.habits.total) * 100) : 0,
                     label: L.t(s.locale, "اليوم", "Jour", "Today")).frame(width: 84, height: 84)
                VStack(alignment: .leading, spacing: 8) {
                    Stat(value: "\(s.habits.doneToday)/\(s.habits.total)",
                         caption: L.t(s.locale, "عادات اليوم", "Habitudes", "Habits"), system: "repeat")
                    Stat(value: "\(s.habits.bestStreak)",
                         caption: L.t(s.locale, "أطول سلسلة", "Meilleure série", "Best streak"), system: "flame.fill")
                }
            }
            .padding(16).frame(maxWidth: .infinity, maxHeight: .infinity).mwBackground().widgetURL(URL(string: "myway://habits"))
        }
        .configurationDisplayName("Habits Tracker").description("Habits Tracker").supportedFamilies([.systemMedium])
    }
}

struct TasksWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayTasks", provider: Provider()) { e in
            let s = e.snap
            HStack(spacing: 16) {
                Ring(value: s.daily.tasksTotal > 0 ? Int(Double(s.daily.tasksDone) / Double(s.daily.tasksTotal) * 100) : 0,
                     label: L.t(s.locale, "المهام", "Tâches", "Tasks")).frame(width: 84, height: 84)
                VStack(alignment: .leading, spacing: 8) {
                    Stat(value: "\(s.daily.tasksDone)", caption: L.t(s.locale, "مكتملة", "Faites", "Done"), system: "checkmark.circle.fill")
                    Stat(value: "\(s.daily.tasksRemaining)", caption: L.t(s.locale, "متبقية", "Restantes", "Remaining"), system: "circle")
                }
            }
            .padding(16).frame(maxWidth: .infinity, maxHeight: .infinity).mwBackground().widgetURL(URL(string: "myway://tasks"))
        }
        .configurationDisplayName("Daily Tasks").description("Daily Tasks").supportedFamilies([.systemMedium])
    }
}

/// Localised label for a weekly-goal key.
func weeklyLabel(_ key: String, _ locale: String) -> String {
    switch key {
    case "tasks": return L.t(locale, "المهام", "Tâches", "Tasks")
    case "habits": return L.t(locale, "العادات", "Habitudes", "Habits")
    case "journal": return L.t(locale, "اليوميات", "Journal", "Journal")
    default: return key
    }
}

struct AnalyticsWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayAnalytics", provider: Provider()) { e in
            let s = e.snap
            VStack(alignment: .leading, spacing: 8) {
                Label(L.t(s.locale, "تحليلات الأسبوع", "Cette semaine", "This week"), systemImage: "chart.bar.fill")
                    .font(.system(size: 13, weight: .bold)).foregroundStyle(.white)
                if s.weekly.isEmpty {
                    Text(L.t(s.locale, "لا بيانات بعد", "Aucune donnée", "No data yet"))
                        .font(.system(size: 12)).foregroundStyle(.white.opacity(0.85))
                } else {
                    ForEach(Array(s.weekly.enumerated()), id: \.offset) { _, w in
                        VStack(alignment: .leading, spacing: 3) {
                            HStack {
                                Text(weeklyLabel(w.key, s.locale)).font(.system(size: 11, weight: .semibold))
                                Spacer()
                                Text("\(w.current)/\(w.target)").font(.system(size: 11))
                            }.foregroundStyle(.white)
                            ProgressView(value: Double(w.percent) / 100).tint(.white)
                        }
                    }
                }
            }
            .padding(16).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
            .mwBackground().widgetURL(URL(string: "myway://analytics"))
        }
        .configurationDisplayName("Weekly Analytics").description("Weekly Analytics").supportedFamilies([.systemMedium])
    }
}

struct RoutineWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayRoutine", provider: Provider()) { e in
            let s = e.snap
            VStack(alignment: .leading, spacing: 8) {
                Label(L.t(s.locale, "روتين اليوم", "Routine du jour", "Today's routine"), systemImage: "calendar")
                    .font(.system(size: 13, weight: .bold))
                HStack(spacing: 10) {
                    Stat(value: "\(s.planner.done)/\(s.planner.total)", caption: L.t(s.locale, "منجز", "Fait", "Done"), system: "checkmark")
                    if let title = s.planner.nextTitle {
                        VStack(alignment: .leading, spacing: 2) {
                            Text(L.t(s.locale, "التالي", "À suivre", "Next")).font(.system(size: 10)).opacity(0.85)
                            Text((s.planner.nextTime.map { "\($0) · " } ?? "") + title)
                                .font(.system(size: 13, weight: .semibold)).lineLimit(2)
                        }.frame(maxWidth: .infinity, alignment: .leading)
                    }
                }
            }
            .foregroundStyle(.white).padding(16).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
            .mwBackground().widgetURL(URL(string: "myway://routines"))
        }
        .configurationDisplayName("My Routine").description("My Routine").supportedFamilies([.systemMedium])
    }
}

struct JournalWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayJournal", provider: Provider()) { e in
            let s = e.snap
            VStack(spacing: 8) {
                Image(systemName: s.journal.journaledToday ? "book.closed.fill" : "book.closed")
                    .font(.system(size: 26))
                Text(s.journal.journaledToday
                     ? L.t(s.locale, "دوّنت اليوم ✓", "Journal fait ✓", "Journaled today ✓")
                     : L.t(s.locale, "دوّن يومياتك", "Écris ton journal", "Write your journal"))
                    .font(.system(size: 14, weight: .semibold, design: .rounded)).multilineTextAlignment(.center)
            }
            .foregroundStyle(.white).padding(16).frame(maxWidth: .infinity, maxHeight: .infinity)
            .mwBackground().widgetURL(URL(string: "myway://journal"))
        }
        .configurationDisplayName("Journal Reminder").description("Journal Reminder").supportedFamilies([.systemMedium])
    }
}

// MARK: - LARGE widgets (remaining variants)

struct GoalsDashboardWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayGoalsDashboard", provider: Provider()) { e in
            let s = e.snap
            VStack(alignment: .leading, spacing: 10) {
                Label(L.t(s.locale, "أهدافي", "Mes objectifs", "My Goals"), systemImage: "target")
                    .font(.system(size: 15, weight: .bold))
                if s.goals.items.isEmpty {
                    Text(L.t(s.locale, "لا أهداف نشطة", "Aucun objectif actif", "No active goals"))
                        .font(.system(size: 13)).opacity(0.85)
                } else {
                    ForEach(Array(s.goals.items.prefix(6).enumerated()), id: \.offset) { _, g in
                        VStack(alignment: .leading, spacing: 3) {
                            HStack {
                                Text(g.title).font(.system(size: 13, weight: .semibold)).lineLimit(1)
                                Spacer(); Text("\(g.progress)%").font(.system(size: 12))
                            }
                            ProgressView(value: Double(g.progress) / 100).tint(.white)
                        }
                    }
                }
            }
            .foregroundStyle(.white).padding(18).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
            .mwBackground().widgetURL(URL(string: "myway://goals"))
        }
        .configurationDisplayName("My Goals Dashboard").description("All active goals").supportedFamilies([.systemLarge])
    }
}

struct LearningDashboardWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayLearningDashboard", provider: Provider()) { e in
            let s = e.snap
            VStack(spacing: 14) {
                Label(L.t(s.locale, "لوحة التعلّم", "Apprentissage", "Learning"), systemImage: "brain.head.profile")
                    .font(.system(size: 15, weight: .bold)).frame(maxWidth: .infinity, alignment: .leading)
                HStack(spacing: 12) {
                    academyCard(L.t(s.locale, "الألمانية", "Allemand", "German"), s.german.accuracy, s.german.due, s.german.attempts, "character.book.closed", s.locale)
                    academyCard(L.t(s.locale, "الأسنان", "Dentaire", "Dental"), s.dental.accuracy, s.dental.due, s.dental.attempts, "cross.case", s.locale)
                }
                if s.german.dailyDone {
                    Label(L.t(s.locale, "تحدّي اليوم مكتمل", "Défi du jour fait", "Daily challenge done"), systemImage: "checkmark.seal.fill")
                        .font(.system(size: 12, weight: .semibold)).frame(maxWidth: .infinity, alignment: .leading)
                }
            }
            .foregroundStyle(.white).padding(18).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
            .mwBackground().widgetURL(URL(string: "myway://learning"))
        }
        .configurationDisplayName("My Learning Dashboard").description("Academies").supportedFamilies([.systemLarge])
    }
    func academyCard(_ title: String, _ acc: Int, _ due: Int, _ att: Int, _ icon: String, _ locale: String) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            Label(title, systemImage: icon).font(.system(size: 12, weight: .bold))
            Text("\(acc)%").font(.system(size: 26, weight: .bold, design: .rounded))
            Text("\(due) " + L.t(locale, "للمراجعة", "à réviser", "due")).font(.system(size: 10)).opacity(0.85)
            Text("\(att) " + L.t(locale, "محاولة", "tentatives", "attempts")).font(.system(size: 10)).opacity(0.7)
        }
        .frame(maxWidth: .infinity, alignment: .leading).mwGlass()
    }
}

struct StatisticsWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayStatistics", provider: Provider()) { e in
            let s = e.snap
            VStack(spacing: 14) {
                HStack {
                    Label(L.t(s.locale, "إحصائياتي", "Mes statistiques", "My Statistics"), systemImage: "chart.line.uptrend.xyaxis")
                        .font(.system(size: 15, weight: .bold))
                    Spacer()
                    Text("\(s.achievements.points) · " + L.t(s.locale, "مستوى", "Niv.", "Lvl") + " \(s.achievements.level)")
                        .font(.system(size: 12, weight: .semibold))
                }
                HStack(spacing: 14) {
                    Ring(value: s.daily.progress, label: L.t(s.locale, "اليوم", "Jour", "Today")).frame(width: 80, height: 80)
                    VStack(alignment: .leading, spacing: 8) {
                        ForEach(Array(s.weekly.enumerated()), id: \.offset) { _, w in
                            VStack(alignment: .leading, spacing: 2) {
                                HStack { Text(weeklyLabel(w.key, s.locale)).font(.system(size: 11, weight: .semibold))
                                    Spacer(); Text("\(w.percent)%").font(.system(size: 11)) }
                                ProgressView(value: Double(w.percent) / 100).tint(.white)
                            }
                        }
                    }.frame(maxWidth: .infinity)
                }
            }
            .foregroundStyle(.white).padding(18).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
            .mwBackground().widgetURL(URL(string: "myway://analytics"))
        }
        .configurationDisplayName("My Statistics").description("Progress over time").supportedFamilies([.systemLarge])
    }
}

// MARK: - LOCK SCREEN (accessory) widgets

struct LockWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "MyWayLock", provider: Provider()) { e in
            LockView(snap: e.snap)
        }
        .configurationDisplayName("MY WAY").description("Lock screen")
        .supportedFamilies([.accessoryCircular, .accessoryRectangular, .accessoryInline])
    }
}

struct LockView: View {
    @Environment(\.widgetFamily) var family
    let snap: WidgetSnapshot
    var body: some View {
        switch family {
        case .accessoryCircular:
            Gauge(value: Double(snap.daily.progress), in: 0...100) {
                Image(systemName: "sparkles")
            } currentValueLabel: {
                Text("\(snap.daily.progress)")
            }
            .gaugeStyle(.accessoryCircular)
            .widgetURL(URL(string: "myway://home"))
        case .accessoryRectangular:
            VStack(alignment: .leading, spacing: 2) {
                Text(L.t(snap.locale, "اليوم \(snap.daily.progress)%", "Jour \(snap.daily.progress)%", "Today \(snap.daily.progress)%"))
                    .font(.headline)
                Text(L.t(snap.locale, "\(snap.daily.tasksRemaining) مهام · \(snap.habits.bestStreak) سلسلة",
                         "\(snap.daily.tasksRemaining) tâches · série \(snap.habits.bestStreak)",
                         "\(snap.daily.tasksRemaining) tasks · \(snap.habits.bestStreak) streak"))
                    .font(.caption2)
            }
            .widgetURL(URL(string: "myway://home"))
        default: // .accessoryInline
            Text(L.t(snap.locale, "MY WAY \(snap.daily.progress)%", "MY WAY \(snap.daily.progress)%", "MY WAY \(snap.daily.progress)%"))
        }
    }
}

// MARK: - Bundle

@main
struct MyWayWidgetBundle: WidgetBundle {
    @WidgetBundleBuilder
    var body: some Widget {
        LauncherWidget()
        DailyProgressWidget()
        GoalsWidget()
        LearningWidget()
        AchievementsWidget()
        MotivationWidget()
        HabitsWidget()
        TasksWidget()
        AnalyticsWidget()
        RoutineWidget()
        JournalWidget()
        DashboardWidget()
        QuickAccessWidget()
        GoalsDashboardWidget()
        LearningDashboardWidget()
        StatisticsWidget()
        LockWidget()
    }
}
