import { CalendarDays } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import type { TimelineOverviewItem } from "../types/timeline-overview.type";

import { TimelineProgress } from "./timeline-progress";
import { TimelineStatusBadge } from "./timeline-status-badge";

interface Props {
  timeline: TimelineOverviewItem;
}

export function TimelineItem({ timeline }: Props) {
  return (
    <Card>
      <CardContent className="space-y-4 p-4">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="font-semibold">{timeline.projectName}</h4>

            <p className="text-sm text-muted-foreground">
              {timeline.projectCode}
            </p>
          </div>

          <TimelineStatusBadge status={timeline.status} />
        </div>

        <TimelineProgress value={timeline.progress} />

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <CalendarDays className="size-4" />

            {timeline.startDate
              ? new Date(timeline.startDate).toLocaleDateString()
              : "-"}
          </div>

          <div>
            {timeline.dueDate
              ? new Date(timeline.dueDate).toLocaleDateString()
              : "-"}
          </div>
        </div>

        <div className="text-xs text-muted-foreground">
          {timeline.daysRemaining === null
            ? "No due date"
            : timeline.daysRemaining < 0
              ? `${Math.abs(timeline.daysRemaining)} days overdue`
              : `${timeline.daysRemaining} days remaining`}
        </div>
      </CardContent>
    </Card>
  );
}
