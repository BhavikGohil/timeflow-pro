import { prisma } from "@/lib/prisma";

interface ReorderTaskInput {
  id: string;
  displayOrder: number;
}

export async function reorderTaskDisplayOrder(tasks: ReorderTaskInput[]) {
  return prisma.$transaction(
    tasks.map((task) =>
      prisma.task.update({
        where: {
          id: task.id,
        },
        data: {
          displayOrder: task.displayOrder,
        },
      }),
    ),
  );
}
