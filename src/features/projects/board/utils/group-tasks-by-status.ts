import { TaskStatus } from "@prisma/client";

import { BOARD_COLUMNS, BoardColumn, BoardTask } from "../types/project-board";

export function groupTasksByStatus(tasks: BoardTask[]): BoardColumn[] {
  return Object.values(TaskStatus).map((status) => ({
    id: status,

    title: BOARD_COLUMNS[status],

    tasks: tasks
      .filter((task) => task.status === status)
      .sort((a, b) => a.displayOrder - b.displayOrder),
  }));
}
