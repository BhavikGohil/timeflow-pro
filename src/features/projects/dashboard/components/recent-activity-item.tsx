import { formatDistanceToNow } from "date-fns";
import type { RecentActivityItem } from "../types/recent-activity.type";
import { ActivityIcon } from "./activity-icon";
import { ActivityTypeBadge } from "./activity-type-badge";

interface Props {
  activity: RecentActivityItem;
}

export function RecentActivityItem({ activity }: Props) {
  return (
    <div className="flex items-start gap-4 rounded-lg border p-4">
      <div className="flex items-center justify-center rounded-full bg-muted p-2">
        <ActivityIcon type={activity.activityType} />
      </div>
      <div className="mt-2">
        <ActivityTypeBadge type={activity.activityType} />
      </div>

      <div className="flex-1">
        <h4 className="font-medium">{activity.title}</h4>

        <p className="mt-1 text-sm text-muted-foreground">
          {activity.projectName}
        </p>

        <p className="mt-2 text-xs text-muted-foreground">
          {activity.userName} •{" "}
          {formatDistanceToNow(new Date(activity.createdAt), {
            addSuffix: true,
          })}
        </p>
      </div>
    </div>
  );
}
