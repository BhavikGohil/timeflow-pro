"use client";

import { SortableContext } from "@dnd-kit/sortable";
import { verticalListSortingStrategy } from "@dnd-kit/sortable";

import type { BoardColumn } from "../types/project-board";

import { DroppableColumn } from "./droppable-column";

interface SortableColumnProps {
  column: BoardColumn;
}

export function SortableColumn({ column }: SortableColumnProps) {
  return (
    <SortableContext
      items={column.tasks.map((task) => task.id)}
      strategy={verticalListSortingStrategy}
    >
      <DroppableColumn column={column} />
    </SortableContext>
  );
}
