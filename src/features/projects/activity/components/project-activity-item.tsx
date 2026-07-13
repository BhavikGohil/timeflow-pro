import { formatDistanceToNow } from "date-fns";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import type { ProjectActivityItem as Activity } from "../types/project-activity.type";

interface Props {
  activity: Activity;
}

export function ProjectActivityItem({ activity }: Props) {
  return (
    <div className="flex items-start gap-4 rounded-lg border p-4">
      <Avatar>
        <AvatarImage src={activity.userAvatarUrl ?? undefined} />

        <AvatarFallback>{activity.userName.charAt(0)}</AvatarFallback>
      </Avatar>

      <div className="flex-1">
        <p className="font-medium">{activity.title}</p>

        {activity.description && (
          <p className="mt-1 text-sm text-muted-foreground">
            {activity.description}
          </p>
        )}

        <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
          <span>{activity.projectName}</span>

          <span>•</span>

          <span>{activity.userName}</span>

          <span>•</span>

          <span>
            {formatDistanceToNow(new Date(activity.createdAt), {
              addSuffix: true,
            })}
          </span>
        </div>
      </div>
    </div>
  );
}
