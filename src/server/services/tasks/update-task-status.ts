import { TaskStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface UpdateTaskStatusParams {
  taskId: string;
  status: TaskStatus;
  displayOrder?: number;
}

export async function updateTaskStatus({
  taskId,
  status,
  displayOrder,
}: UpdateTaskStatusParams) {
  const task = await prisma.task.findUnique({
    where: {
      id: taskId,
    },
    select: {
      id: true,
    },
  });

  if (!task) {
    throw new Error("Task not found");
  }

  return prisma.task.update({
    where: {
      id: taskId,
    },

    data: {
      status,

      ...(displayOrder !== undefined && {
        displayOrder,
      }),
    },

    select: {
      id: true,
      status: true,
      displayOrder: true,
    },
  });
}
