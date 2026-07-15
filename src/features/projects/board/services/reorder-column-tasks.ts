import { prisma } from "@/lib/prisma";

interface TaskOrder {
  id: string;
  displayOrder: number;
}

export async function reorderColumnTasks(tasks: TaskOrder[]) {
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
