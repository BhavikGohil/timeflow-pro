import { prisma } from "@/lib/prisma";
import { TaskStatus } from "@prisma/client";

interface MoveTaskInput {
  taskId: string;
  status: TaskStatus;
  displayOrder: number;
}

export async function moveTask({
  taskId,
  status,
  displayOrder,
}: MoveTaskInput) {
  return prisma.task.update({
    where: {
      id: taskId,
    },
    data: {
      status,
      displayOrder,
    },
  });
}
