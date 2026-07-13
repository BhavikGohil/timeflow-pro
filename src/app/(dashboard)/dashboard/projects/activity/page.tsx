import { PageContainer } from "@/components/layout/page-container";
import { AnalyticsHeader } from "@/features/projects/analytics/components/analytics-header";
import { AnalyticsOverview } from "@/features/projects/analytics/components/analytics-overview";
import { AnalyticsSection } from "@/features/projects/analytics/components/analytics-section";
import { CompletionTrendChart } from "@/features/projects/analytics/components/completion-trend-chart";

export default function ProjectAnalyticsPage() {
  return (
   <PageContainer
  title="Project Analytics"
  description="Analyze project progress and team performance."
>
  <AnalyticsSection>
    <AnalyticsHeader
      title="Overview"
      description="Key performance indicators for all projects."
    />

    <AnalyticsOverview />

    <CompletionTrendChart />
  </AnalyticsSection>
</PageContainer>
  );
}
