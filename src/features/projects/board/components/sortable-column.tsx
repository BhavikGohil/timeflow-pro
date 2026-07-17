"use client";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import type { BoardTask, BoardColumn } from "../types/project-board";

import { DroppableColumn } from "./droppable-column";

interface SortableColumnProps {
  projectId: string;
  column: BoardColumn;
  wipLimit?: number;
  onTaskClick?: (task: BoardTask) => void;
}

export function SortableColumn({
  projectId,
  column,
  wipLimit,
  onTaskClick,
}: SortableColumnProps) {
  return (
    <SortableContext
      items={column.tasks.map((task) => task.id)}
      strategy={verticalListSortingStrategy}
    >
      <DroppableColumn
        projectId={projectId}
        column={column}
        wipLimit={wipLimit}
        onTaskClick={onTaskClick}
      />
    </SortableContext>
  );
}
