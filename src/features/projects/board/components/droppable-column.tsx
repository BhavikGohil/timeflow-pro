"use client";

import { useDroppable } from "@dnd-kit/core";

import type { BoardColumn } from "../types/project-board";

import { BoardColumnHeader } from "./board-column-header";
import { BoardColumnBody } from "./board-column-body";

interface DroppableColumnProps {
  column: BoardColumn;
}

export function DroppableColumn({ column }: DroppableColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <div
      ref={setNodeRef}
      className={[
        "w-80 shrink-0 rounded-xl border transition-colors",
        isOver ? "border-primary bg-primary/5" : "bg-muted/30",
      ].join(" ")}
    >
      <BoardColumnHeader title={column.title} taskCount={column.tasks.length} />

      <BoardColumnBody tasks={column.tasks} />
    </div>
  );
}
