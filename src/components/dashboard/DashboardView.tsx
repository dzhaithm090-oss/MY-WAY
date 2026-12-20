import { Container } from "@/components/ui/Container";
import { WelcomeHeader } from "./WelcomeHeader";
import { OverviewCards } from "./OverviewCards";
import { TodayTasks } from "./TodayTasks";
import { WeeklyGoals } from "./WeeklyGoals";
import { ModuleList } from "./ModuleList";
import { ActivityFeed } from "./ActivityFeed";
import { DashboardFooter } from "./DashboardFooter";

/**
 * The MY WAY dashboard — a personal life hub for a dental student learning
 * German. Composed of independent, reusable sections.
 */
export function DashboardView() {
  return (
    <Container className="space-y-6 py-6">
      <WelcomeHeader />
      <OverviewCards />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <TodayTasks />
          <WeeklyGoals />
        </div>
        <div className="space-y-6">
          <ActivityFeed />
        </div>
      </div>

      {/* All sections, in the fixed product order (same on mobile & desktop). */}
      <ModuleList />

      <DashboardFooter />
    </Container>
  );
}
