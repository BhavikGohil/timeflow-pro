import { DashboardHeader } from "@/features/projects/dashboard/components/dashboard-header";
import { OverviewCards } from "@/features/projects/dashboard/components/overview-cards";
import { ProgressChartCard } from "@/features/projects/dashboard/components/progress-chart-card";
import { RecentActivities } from "@/features/projects/dashboard/components/recent-activities";
import { TaskStatusChart } from "@/features/projects/dashboard/components/task-status-chart";
import { TeamSummary } from "@/features/projects/dashboard/components/team-summary";
import { UpcomingDeadlines } from "@/features/projects/dashboard/components/upcoming-deadlines";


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
