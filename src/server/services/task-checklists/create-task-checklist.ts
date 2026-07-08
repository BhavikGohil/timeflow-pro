import { prisma } from "@/lib/prisma";

interface Props {
  taskId: string;
  title: string;
}

export async function createTaskChecklist({ taskId, title }: Props) {
  const lastItem = await prisma.taskChecklist.findFirst({
    where: {
      taskId,
      deletedAt: null,
    },

    orderBy: {
      sortOrder: "desc",
    },
  });

  return prisma.taskChecklist.create({
    data: {
      taskId,
      title,
      sortOrder: (lastItem?.sortOrder ?? -1) + 1,
    },
  });
}
