import { prisma } from "@/lib/prisma";

export async function getTaskAttachments(taskId: string) {
  return prisma.taskAttachment.findMany({
    where: {
      taskId,
      deletedAt: null,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}
