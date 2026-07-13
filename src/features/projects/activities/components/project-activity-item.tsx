import { formatDistanceToNow } from "date-fns";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

import type { ProjectActivity } from "../types/project-activity.type";

import { getProjectActivityBadge } from "@/features/projects/utils/get-project-activity-badge";
import { ProjectActivityIcon } from "./project-activity-icon";


interface Props {
  activity: ProjectActivity;
}

export function ProjectActivityItem({ activity }: Props) {
  return (
    <div className="relative flex gap-4 pb-6 last:pb-0">
      {/* Timeline */}
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border bg-background shadow-sm">
          <ProjectActivityIcon type={activity.type} className="h-5 w-5 text-primary" />
        </div>

        <div className="mt-2 h-full w-px flex-1 bg-border last:hidden" />
      </div>

      {/* Content */}
      <div className="flex-1 rounded-lg border bg-card p-4 shadow-sm transition-colors hover:bg-muted/30">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarImage src={activity.user.avatarUrl ?? undefined} />

              <AvatarFallback>
                {activity.user.firstName[0]}
                {activity.user.lastName[0]}
              </AvatarFallback>
            </Avatar>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium">
                  {activity.user.firstName} {activity.user.lastName}
                </span>

                <Badge variant="secondary">
                  {getProjectActivityBadge(activity.type)}
                </Badge>
              </div>

              <p className="mt-1 text-sm font-medium">{activity.title}</p>

              {activity.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {activity.description}
                </p>
              )}
            </div>
          </div>

          <span className="whitespace-nowrap text-xs text-muted-foreground">
            {formatDistanceToNow(activity.createdAt, {
              addSuffix: true,
            })}
          </span>
        </div>
      </div>
    </div>
  );
}
