import { prisma } from "@/lib/prisma";

interface Props {
  taskId: string;
}

export async function deleteTask({ taskId }: Props) {
  return prisma.task.update({
    where: {
      id: taskId,
    },

    data: {
      deletedAt: new Date(),
    },
  });
}
