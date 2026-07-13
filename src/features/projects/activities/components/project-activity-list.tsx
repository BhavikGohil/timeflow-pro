import type { ProjectActivity } from "../types/project-activity.type";

import { ProjectActivityItem } from "./project-activity-item";

interface Props {
  activities: ProjectActivity[];
}

export function ProjectActivityList({ activities }: Props) {
  if (activities.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
        No project activity yet.
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {activities.map((activity) => (
        <ProjectActivityItem key={activity.id} activity={activity} />
      ))}
    </div>
  );
}
