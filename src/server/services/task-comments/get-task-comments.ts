import { prisma } from "@/lib/prisma";

interface Props {
  taskId: string;
}

export async function getTaskComments({ taskId }: Props) {
  return prisma.taskComment.findMany({
    where: {
      taskId,
      deletedAt: null,
    },

    include: {
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          avatarUrl: true,
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}
