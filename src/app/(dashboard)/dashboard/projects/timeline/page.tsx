import { PageContainer } from "@/components/layout/page-container";

import { ProjectNavTabs } from "@/features/projects/navigation/components/project-nav-tabs";

import { TimelineView } from "@/features/projects/timeline/components/timeline-view";

export default function ProjectTimelinePage() {
  return (
    <PageContainer
      title="Project Timeline"
      description="View project milestones, tasks, and important events."
    >
      <div className="space-y-6">
        <ProjectNavTabs />

        <TimelineView />
      </div>
    </PageContainer>
  );
}
