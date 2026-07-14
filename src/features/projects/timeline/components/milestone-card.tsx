import { CalendarDays, Flag } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import type { Milestone } from "../types/milestone.type";

import { MilestoneProgress } from "./milestone-progress";
import { MilestoneStatusBadge } from "./milestone-status-badge";

interface Props {
  milestone: Milestone;
}

export function MilestoneCard({ milestone }: Props) {
  return (
    <Card>
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between">
          <div className="flex gap-3">
            <Flag className="mt-1 h-5 w-5 text-primary" />

            <div>
              <h3 className="font-semibold">{milestone.title}</h3>

              {milestone.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {milestone.description}
                </p>
              )}
            </div>
          </div>

          <MilestoneStatusBadge status={milestone.status} />
        </div>

        <MilestoneProgress value={milestone.progress} />

        {milestone.dueDate && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4" />

            <span>{milestone.dueDate}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
