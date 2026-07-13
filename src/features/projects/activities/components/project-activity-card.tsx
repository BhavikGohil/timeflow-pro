import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ProjectActivity } from "../types/project-activity.type";
import { ProjectActivityList } from "./project-activity-list";

interface Props {
  activities: ProjectActivity[];
}

export function ProjectActivityCard({ activities }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Timeline</CardTitle>
      </CardHeader>

      <CardContent>
        <ProjectActivityList activities={activities} />
      </CardContent>
    </Card>
  );
}
