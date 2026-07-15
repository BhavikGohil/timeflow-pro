"use client";

import type { BoardColumn as Column } from "../types/project-board";
import { BoardColumnBody } from "./board-column-body";
import { BoardColumnHeader } from "./board-column-header";

interface BoardColumnProps {
  column: Column;
  projectId: string;
}

export function BoardColumn({ column }: BoardColumnProps) {
  return (
    <div className="w-80 shrink-0 rounded-xl border bg-muted/30">
      {/* <div className="border-b p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{column.title}</h3>

          <span className="rounded-full bg-background px-2 py-1 text-xs">
            {column.tasks.length}
          </span>
        </div>
      </div> */}
      <BoardColumnHeader title={column.title} taskCount={column.tasks.length} />

      <BoardColumnBody tasks={column.tasks} />
    </div>
  );
}
