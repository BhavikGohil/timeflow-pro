import { prisma } from "@/lib/prisma";

import type { UpcomingDeadlinesResponse } from "@/features/projects/dashboard/types/upcoming-deadlines.type";

export async function getUpcomingDeadlines(): Promise<UpcomingDeadlinesResponse> {
  const today = new Date();

  const tasks = await prisma.task.findMany({
    where: {
      deletedAt: null,

      dueDate: {
        not: null,

        gte: today,
      },
    },

    include: {
      project: {
        select: {
          id: true,

          name: true,
        },
      },

      assignedTo: {
        select: {
          id: true,

          firstName: true,

          lastName: true,

          avatarUrl: true,
        },
      },
    },

    orderBy: {
      dueDate: "asc",
    },

    take: 10,
  });

  return {
    deadlines: tasks.map((task) => ({
      id: task.id,

      title: task.name,

      dueDate: task.dueDate!,

      priority: task.priority,

      status: task.status,

      projectId: task.project.id,

      projectName: task.project.name,

      assigneeId: task.assignedTo?.id ?? null,

      assigneeName: task.assignedTo
        ? `${task.assignedTo.firstName} ${task.assignedTo.lastName}`
        : null,

      assigneeAvatarUrl: task.assignedTo?.avatarUrl ?? null,

      daysRemaining: Math.ceil(
        (task.dueDate!.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
      ),
    })),
  };
}
