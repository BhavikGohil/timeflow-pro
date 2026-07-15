import { prisma } from "@/lib/prisma";
import { TaskStatus } from "@prisma/client";

export async function getUserSummary(userId: string) {
  const [projects, tasks, completedTasks] = await Promise.all([
    prisma.projectMember.count({
      where: {
        userId,
      },
    }),

    prisma.task.count({
      where: {
        assignedToId: userId,
        deletedAt: null,
      },
    }),

    prisma.task.count({
      where: {
        assignedToId: userId,
        deletedAt: null,
        status: TaskStatus.COMPLETED,
      },
    }),
  ]);

  return {
    projects,
    tasks,
    completedTasks,
  };
}