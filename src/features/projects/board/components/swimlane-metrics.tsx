"use client";

import type { Swimlane } from "../types/board-grouping";

interface Props {
  lane: Swimlane;
}

export function SwimlaneMetrics({ lane }: Props) {
  const tasks = lane.columns.flatMap((column) => column.tasks);

  const total = tasks.length;

  const completed = tasks.filter((task) => task.status === "COMPLETED").length;

  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="flex items-center gap-4 text-xs text-muted-foreground">
      <span>{total} Tasks</span>
      <span>{completed} Completed</span>
      <span>{progress}% Done</span>
    </div>
  );
}
