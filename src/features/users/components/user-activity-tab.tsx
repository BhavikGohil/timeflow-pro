import { Card, CardContent } from "@/components/ui/card";
import { ActivityLog } from "@prisma/client";

interface Props {
  activities: ActivityLog[];
}

export function UserActivityTab({ activities }: Props) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="border-b pb-4">
              <p className="font-medium">{activity.action}</p>

              <p className="text-sm text-muted-foreground">
                {activity.description}
              </p>

              <p className="text-xs text-muted-foreground">
                {new Date(activity.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
