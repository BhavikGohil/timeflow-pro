import { PageContainer } from "@/components/layout/page-container";

import { AnalyticsOverview } from "@/features/projects/analytics/components/analytics-overview";
import { CompletionTrendChart } from "@/features/projects/analytics/components/completion-trend-chart";
import { TaskVelocityChart } from "@/features/projects/analytics/components/task-velocity-chart";
import { TeamPerformanceChart } from "@/features/projects/analytics/components/team-performance-chart";
import { TeamSummary } from "@/features/projects/dashboard/components/team-summary";
import { ProjectNavTabs } from "@/features/projects/navigation/components/project-nav-tabs";

export default function ProjectAnalyticsPage() {
  return (
    <PageContainer
      title="Project Analytics"
      description="Analyze project progress and team performance."
    >
      <div className="space-y-6">
        <ProjectNavTabs />

        <AnalyticsOverview />

        <div className="grid gap-6 xl:grid-cols-2">
          <CompletionTrendChart />

          <TaskVelocityChart />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <TeamPerformanceChart />

          <TeamSummary />
        </div>
      </div>
    </PageContainer>
  );
}
