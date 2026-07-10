import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import type { TaskActivity } from "../types/task-activity.type";

import { TaskActivityItem } from "./task-activity-item";

interface Props {
  activities: TaskActivity[];
}

export function TaskActivityCard({ activities }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Timeline</CardTitle>
      </CardHeader>

      <CardContent>
        {activities.length === 0 ? (
          <p className="text-sm text-muted-foreground">No activity found.</p>
        ) : (
          <div className="divide-y">
            {activities.map((activity) => (
              <TaskActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
