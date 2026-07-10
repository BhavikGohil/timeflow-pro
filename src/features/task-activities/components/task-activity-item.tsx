import { formatDistanceToNow } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { TaskActivity } from "../types/task-activity.type";
import { getActivityDescription } from "../lib/activity-description";
import { TaskActivityIcon } from "./task-activity-icon";

interface Props {
  activity: TaskActivity;
}

export function TaskActivityItem({ activity }: Props) {
  const initials = `${activity.user.firstName.charAt(0)}${activity.user.lastName.charAt(0)}`;

  return (
    <div className="flex gap-4 py-4">
      <Avatar className="h-9 w-9">
        <AvatarImage src={activity.user.avatarUrl ?? undefined} />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>

      <div className="flex-1 space-y-2">
        <div className="flex items-start gap-2">
          <TaskActivityIcon
            type={activity.type}
            className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground"
          />
          <div className="space-y-1">
            <p className="text-sm">
              <span className="font-medium">
                {activity.user.firstName} {activity.user.lastName}
              </span>{" "}
              <span className="text-muted-foreground">
                {getActivityDescription(activity)}
              </span>
            </p>

            {activity.field && (
              <p className="text-sm text-muted-foreground">
                <strong>{activity.field}</strong>

                {activity.oldValue && <> {activity.oldValue}</>}

                {activity.newValue && (
                  <>
                    {" → "}
                    {activity.newValue}
                  </>
                )}
              </p>
            )}

            <p className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(activity.createdAt), {
                addSuffix: true,
              })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
