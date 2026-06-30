import { prisma } from "@/lib/prisma";

export async function getUserTasks(userId: string) {
  return prisma.task.findMany({
    where: {
      assignedToId: userId,
      deletedAt: null,
    },

    select: {
      id: true,
      name: true,
      status: true,
      priority: true,

      project: {
        select: {
          id: true,
          name: true,
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}