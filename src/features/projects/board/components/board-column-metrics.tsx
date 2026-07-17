"use client";

import { Progress } from "@/components/ui/progress";

import type { BoardColumn } from "../types/project-board";

import { getColumnMetrics } from "../utils/get-column-metrics";

interface Props {
  column: BoardColumn;
}

export function BoardColumnMetrics({ column }: Props) {
  const metrics = getColumnMetrics(column);

  return (
    <div className="space-y-3 border-b bg-background/60 px-4 py-3">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{metrics.taskCount} Tasks</span>

        <span>{metrics.estimatedHours}h</span>
      </div>

      <Progress value={metrics.progress} />

      <div className="text-center text-xs text-muted-foreground">
        {metrics.completedTasks} completed
      </div>
    </div>
  );
}
