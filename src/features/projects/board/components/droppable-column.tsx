"use client";

import { useDroppable } from "@dnd-kit/core";

import type { BoardTask, BoardColumn } from "../types/project-board";

import { BoardColumnHeader } from "./board-column-header";
import { BoardColumnBody } from "./board-column-body";
import { getWipState } from "../utils/get-wip-state";
import { getWipLimit } from "../utils/get-wip-limit";
import { WipWarning } from "./wip-warning";

interface DroppableColumnProps {
  projectId: string;
  column: BoardColumn;
  wipLimit?: number;
  onTaskClick?: (task: BoardTask) => void;
}
export function DroppableColumn({
  projectId,
  column,
  wipLimit,
  onTaskClick,
}: DroppableColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const wipState = getWipState(column);
  const limit = getWipLimit(column.id);

  return (
    <div
      ref={setNodeRef}
      className={[
        "w-80 flex-none rounded-xl border flex flex-col h-[70vh] transition-colors",

        isOver && "border-primary bg-primary/5",

        wipState === "warning" && "border-yellow-300 bg-yellow-50/40",

        wipState === "exceeded" && "border-red-300 bg-red-50/40",

        !isOver && wipState === "normal" && "bg-muted/30",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <BoardColumnHeader
        title={column.title}
        taskCount={column.tasks.length}
        wipLimit={wipLimit}
      />

      <BoardColumnBody
        projectId={projectId}
        tasks={column.tasks}
        onTaskClick={onTaskClick}
      />

      <WipWarning current={column.tasks.length} limit={limit} />
    </div>
  );
}
