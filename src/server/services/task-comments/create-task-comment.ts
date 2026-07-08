import { prisma } from "@/lib/prisma";

interface Props {
  taskId: string;
  userId: string;
  comment: string;
}

export async function createTaskComment({ taskId, userId, comment }: Props) {
  return prisma.taskComment.create({
    data: {
      taskId,
      userId,
      comment,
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
  });
}
