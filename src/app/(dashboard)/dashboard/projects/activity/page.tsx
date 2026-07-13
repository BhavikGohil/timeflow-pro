import { PageContainer } from "@/components/layout/page-container";

import { CompletionTrendChart } from "@/features/projects/analytics/components/completion-trend-chart";

export default function ProjectAnalyticsPage() {
  return (
    <PageContainer
      title="Project Analytics"
      description="Analyze project progress, team productivity, and performance metrics."
    >
      <CompletionTrendChart />
    </PageContainer>
  );
}
