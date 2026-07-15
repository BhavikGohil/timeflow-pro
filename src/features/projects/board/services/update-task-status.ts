import { TaskStatus } from "@prisma/client";

import { moveTask } from "./move-task";

interface UpdateTaskStatusInput {
  taskId: string;
  status: TaskStatus;
  displayOrder?: number;
}

export async function updateTaskStatus({
  taskId,
  status,
  displayOrder = 0,
}: UpdateTaskStatusInput) {
  return moveTask({
    taskId,
    status,
    displayOrder,
  });
}
