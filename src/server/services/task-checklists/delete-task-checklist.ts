import { prisma } from "@/lib/prisma";

interface Props {
  checklistId: string;
}

export async function deleteTaskChecklist({ checklistId }: Props) {
  return prisma.taskChecklist.update({
    where: {
      id: checklistId,
    },

    data: {
      deletedAt: new Date(),
    },
  });
}
