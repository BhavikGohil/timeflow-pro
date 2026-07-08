import { prisma } from "@/lib/prisma";

interface Props {
  checklistId: string;
  title?: string;
  completed?: boolean;
}

export async function updateTaskChecklist({
  checklistId,
  title,
  completed,
}: Props) {
  return prisma.taskChecklist.update({
    where: {
      id: checklistId,
    },

    data: {
      ...(title !== undefined && {
        title,
      }),

      ...(completed !== undefined && {
        completed,
        completedAt: completed ? new Date() : null,
      }),
    },
  });
}
