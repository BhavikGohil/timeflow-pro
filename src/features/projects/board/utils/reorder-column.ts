import type { BoardTask } from "../types/project-board";

export function reorderColumn(tasks: BoardTask[]) {
  return tasks.map((task, index) => ({
    ...task,

    displayOrder: index,
  }));
}
