import { prisma } from "@/lib/prisma";

interface GetTaskOptions {
  projectId: string;
  taskId: string;
}

export async function getTask({ projectId, taskId }: GetTaskOptions) {
  return prisma.task.findFirst({
    where: {
      id: taskId,
      projectId,
      deletedAt: null,
    },
    include: {
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      project: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
}
