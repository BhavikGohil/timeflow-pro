import { CalendarDays } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import type { UpcomingDeadlineItem } from "../types/upcoming-deadlines.type";
import { DeadlinePriorityBadge } from "./deadline-priority-badge";
import { DeadlineStatusBadge } from "./deadline-status-badge";

interface Props {
  deadline: UpcomingDeadlineItem;
}

export function UpcomingDeadlineCard({ deadline }: Props) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-4">
        <div className="space-y-2">
          <h4 className="font-semibold">{deadline.title}</h4>

          <p className="text-sm text-muted-foreground">
            {deadline.projectName}
          </p>

          <div className="flex flex-wrap gap-2">
            <DeadlinePriorityBadge priority={deadline.priority} />

            <DeadlineStatusBadge status={deadline.status} />
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="text-right">
            <div className="flex items-center justify-end gap-1 text-sm text-muted-foreground">
              <CalendarDays className="size-4" />

              {deadline.daysRemaining === 0
                ? "Today"
                : `${deadline.daysRemaining} days`}
            </div>

            <p className="mt-1 text-xs text-muted-foreground">
              {new Date(deadline.dueDate).toLocaleDateString()}
            </p>
          </div>

          <Avatar>
            <AvatarImage src={deadline.assigneeAvatarUrl ?? ""} />

            <AvatarFallback>
              {deadline.assigneeName
                ?.split(" ")
                .map((part) => part[0])
                .join("") ?? "NA"}
            </AvatarFallback>
          </Avatar>
        </div>
      </CardContent>
    </Card>
  );
}
