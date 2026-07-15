import { arrayMove } from "@dnd-kit/sortable";

import type { BoardTask } from "../types/project-board";

interface ReorderTasksOptions {
  tasks: BoardTask[];
  activeId: string;
  overId: string;
}

export function reorderTasks({
  tasks,
  activeId,
  overId,
}: ReorderTasksOptions): BoardTask[] {
  const oldIndex = tasks.findIndex((task) => task.id === activeId);

  const newIndex = tasks.findIndex((task) => task.id === overId);

  if (oldIndex === -1 || newIndex === -1) {
    return tasks;
  }

  return arrayMove(tasks, oldIndex, newIndex).map((task, index) => ({
    ...task,
    displayOrder: index,
  }));
}
