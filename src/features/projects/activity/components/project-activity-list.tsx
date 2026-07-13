"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Activity } from "lucide-react";
import { useProjectActivities } from "../hooks/use-project-activities";
import { DashboardCardSkeleton } from "../../dashboard/components/dashboard-card-skeleton";
import { DashboardCardHeader } from "../../dashboard/components/dashboard-card-header";
import { ProjectActivityEmpty } from "./project-activity-empty";
import { ProjectActivityItem } from "./project-activity-item";


export function ProjectActivityList() {
  const { data, isLoading } = useProjectActivities();

  if (isLoading) {
    return <DashboardCardSkeleton rows={10} />;
  }

  return (
    <Card>
      <DashboardCardHeader
        title="Project Activity"
        description="Latest project and task activities"
        icon={Activity}
      />

      <CardContent className="space-y-4">
        {data?.activities.length ? (
          data.activities.map((activity) => (
            <ProjectActivityItem key={activity.id} activity={activity} />
          ))
        ) : (
          <ProjectActivityEmpty />
        )}
      </CardContent>
    </Card>
  );
}
