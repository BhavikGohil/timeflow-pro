import type { BoardColumn } from "../types/project-board";

export interface BoardStats {
  total: number;
  completed: number;
  overdue: number;
  inProgress: number;
}

export function getBoardStats(columns: BoardColumn[]): BoardStats {
  const tasks = columns.flatMap((column) => column.tasks);

  const now = Date.now();

  return {
    total: tasks.length,

    completed: tasks.filter((task) => task.status === "COMPLETED").length,

    inProgress: tasks.filter((task) => task.status === "IN_PROGRESS").length,

    overdue: tasks.filter((task) => {
      if (!task.dueDate) {
        return false;
      }

      return (
        new Date(task.dueDate).getTime() < now && task.status !== "COMPLETED"
      );
    }).length,
  };
}
