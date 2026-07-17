"use client";

import type { BoardColumn } from "../types/project-board";

interface Props {
  column: BoardColumn;
}

export function BoardColumnFooter({ column }: Props) {
  const estimated = column.tasks.reduce(
    (sum, task) => sum + (task.estimatedHours ?? 0),
    0,
  );

  const actual = column.tasks.reduce(
    (sum, task) => sum + (task.actualHours ?? 0),
    0,
  );

  return (
    <div className="border-t bg-muted/30 px-4 py-3 text-xs text-muted-foreground">
      <div className="flex items-center justify-between">
        <span>Estimated</span>

        <span>{estimated}h</span>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <span>Actual</span>

        <span>{actual}h</span>
      </div>
    </div>
  );
}
