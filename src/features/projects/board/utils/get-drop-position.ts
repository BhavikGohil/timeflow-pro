import type { BoardTask } from "../types/project-board";

export function getDropPosition(tasks: BoardTask[], overId: string) {
  if (tasks.length === 0) {
    return 0;
  }

  const index = tasks.findIndex((task) => task.id === overId);

  if (index === -1) {
    return tasks.length;
  }

  return index;
}
