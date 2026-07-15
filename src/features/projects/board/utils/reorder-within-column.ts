import { arrayMove } from "@dnd-kit/sortable";

import type { BoardTask } from "../types/project-board";

import { reorderColumn } from "./reorder-column";

export function reorderWithinColumn(
  tasks: BoardTask[],
  taskId: string,
  displayOrder: number,
) {
  const oldIndex = tasks.findIndex((task) => task.id === taskId);

  if (oldIndex === -1) {
    return tasks;
  }

  const newIndex = Math.min(Math.max(displayOrder, 0), tasks.length - 1);

  return reorderColumn(arrayMove(tasks, oldIndex, newIndex));
}
