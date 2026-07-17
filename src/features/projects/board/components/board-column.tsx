"use client";

import type { BoardColumn as Column } from "../types/project-board";

import { getWipLimit } from "../utils/get-wip-limit";

import { BoardColumnBody } from "./board-column-body";
import { BoardColumnHeader } from "./board-column-header";

interface BoardColumnProps {
  column: Column;
  projectId: string;
}

export function BoardColumn({ column, projectId }: BoardColumnProps) {
  return (
    <div className="w-80 shrink-0 rounded-xl border bg-muted/30">
      <BoardColumnHeader
        title={column.title}
        taskCount={column.tasks.length}
        wipLimit={getWipLimit(column.id)}
      />

      <BoardColumnBody tasks={column.tasks} projectId={projectId} />
    </div>
  );
}
