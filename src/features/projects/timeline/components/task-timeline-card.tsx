import { CalendarDays, CheckSquare } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import type { TaskTimelineItem } from "../types/task-timeline.type";

import { TaskProgress } from "./task-progress";
import { TaskStatusBadge } from "./task-status-badge";

interface TaskTimelineCardProps {
  task: TaskTimelineItem;
}

export function TaskTimelineCard({ task }: TaskTimelineCardProps) {
  return (
    <Card>
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between">
          <div className="flex gap-3">
            <CheckSquare className="mt-1 h-5 w-5 text-primary" />

            <div>
              <h3 className="font-semibold">{task.name}</h3>

              {task.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {task.description}
                </p>
              )}
            </div>
          </div>

          <TaskStatusBadge status={task.status} />
        </div>

        <TaskProgress progress={task.progress} />

        {task.dueDate && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4" />

            <span>{task.dueDate}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
