"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ActivityLog } from "@prisma/client";

interface Props {
  activities: ActivityLog[];
}

export default function UserActivityTab({
  activities,
}: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity</CardTitle>
      </CardHeader>

      <CardContent>
        {activities.length === 0 ? (
          <p className="text-muted-foreground">
            No activity found.
          </p>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="border-b pb-3 last:border-none"
              >
                <p className="font-medium">
                  {activity.action}
                </p>

                <p className="text-sm text-muted-foreground">
                  {activity.description ?? "-"}
                </p>

                <p className="text-xs text-muted-foreground">
                  {new Date(activity.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}