import { DashboardHeader } from "@/features/dashboard-projects/components/dashboard-header";
import { OverviewCards } from "@/features/dashboard-projects/components/overview-cards";
import { ProgressChartCard } from "@/features/dashboard-projects/components/progress-chart-card";
import { RecentActivities } from "@/features/dashboard-projects/components/recent-activities";
import { TaskStatusChart } from "@/features/dashboard-projects/components/task-status-chart";
import { TeamSummary } from "@/features/dashboard-projects/components/team-summary";
import { UpcomingDeadlines } from "@/features/dashboard-projects/components/upcoming-deadlines";


export default function ProjectDashboardPage() {
  return (
    <div className="space-y-6">
      <DashboardHeader />

      <OverviewCards />

      <div className="grid gap-6 xl:grid-cols-2">
        <ProgressChartCard />

        <TaskStatusChart />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <UpcomingDeadlines />

        <TeamSummary />
      </div>

      <RecentActivities />
    </div>
  );
}
