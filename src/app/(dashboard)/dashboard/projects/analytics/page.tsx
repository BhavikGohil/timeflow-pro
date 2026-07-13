import { PageContainer } from "@/components/layout/page-container";
import { AnalyticsOverview } from "@/features/projects/analytics/components/analytics-overview";
import { CompletionTrendChart } from "@/features/projects/analytics/components/completion-trend-chart";
import { TaskVelocityChart } from "@/features/projects/analytics/components/task-velocity-chart";
import { TeamPerformanceChart } from "@/features/projects/analytics/components/team-performance-chart";

export default function ProjectAnalyticsPage() {
  return (
    <PageContainer
      title="Project Analytics"
      description="Analyze project progress and team performance."
    >
      <div className="space-y-6">
        <AnalyticsOverview />

        <CompletionTrendChart />

        <TaskVelocityChart />

        <TeamPerformanceChart />
      </div>
    </PageContainer>
  );
}
