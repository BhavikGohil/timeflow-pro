import { PageContainer } from "@/components/layout/page-container";

import { DashboardHeader } from "@/features/projects/dashboard/components/dashboard-header";
import { OverviewCards } from "@/features/projects/dashboard/components/overview-cards";
import { ProgressChartCard } from "@/features/projects/dashboard/components/progress-chart-card";

export default function ProjectDashboardPage() {
  return (
    <div className="space-y-6">
      <DashboardHeader />

      <OverviewCards />

      <ProgressChartCard />
    </div>
  );
}
