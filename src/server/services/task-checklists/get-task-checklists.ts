import { prisma } from "@/lib/prisma";

export async function getTaskChecklists(taskId: string) {
  return prisma.taskChecklist.findMany({
    where: {
      taskId,
      deletedAt: null,
    },

    orderBy: {
      sortOrder: "asc",
    },
  });
}
