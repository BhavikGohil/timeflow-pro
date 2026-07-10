import { prisma } from "@/lib/prisma";

interface Props {
  taskId: string;
}

export async function getTaskActivities({ taskId }: Props) {
  return prisma.taskActivity.findMany({
    where: {
      taskId,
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
