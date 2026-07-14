import { PageContainer } from "@/components/layout/page-container";
import { ProjectActivityTimeline } from "@/features/projects/activity/components/project-activity-timeline";

import { ProjectNavTabs } from "@/features/projects/navigation/components/project-nav-tabs";


export default function ProjectActivityPage() {
  return (
    <PageContainer
      title="Project Activity"
      description="Track recent project updates, changes, and user actions."
    >
      <div className="space-y-6">
        <ProjectNavTabs />

        <ProjectActivityTimeline />
      </div>
    </PageContainer>
  );
}
