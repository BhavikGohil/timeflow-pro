import { ProjectNavTabs } from "@/features/projects/navigation/components/project-nav-tabs";
import { ProjectActivityTimeline } from "@/features/projects/activity/components/project-activity-timeline";
import { ActivitySummaryCards } from "@/features/projects/activity/components/activity-summary-cards";
import { PageContainer } from "@/components/layout/page-container";

export default function ProjectActivityPage() {
  return (
    <PageContainer
      title="Project Activity"
      description="Analyze project progress and team performance."
    >
      <div className="space-y-6">

        <ProjectNavTabs />

        <ActivitySummaryCards />

        <ProjectActivityTimeline />
      </div>
    </PageContainer>
  );
}
