import { PageContainer } from "@/components/layout/page-container";
import { ProjectActivityList } from "@/features/projects/activity/components/project-activity-list";

export default function ProjectActivityPage() {
  return (
    <PageContainer
      title="Project Activity"
      description="Track all project and task activities"
    >
      <ProjectActivityList />
    </PageContainer>
  );
}
