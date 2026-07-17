import { prisma } from "@/lib/prisma";

import { groupTasksByStatus } from "../utils/group-tasks-by-status";

export async function getProjectBoard(projectId: string) {
  const tasks = await prisma.task.findMany({
    where: {
      projectId,
      deletedAt: null,
    },

    orderBy: {
      displayOrder: "asc",
    },

    include: {
      assignedTo: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          avatarUrl: true,
        },
      },
    },
  });

  return {
    projectId,

    columns: groupTasksByStatus(
      tasks.map((task) => ({
        id: task.id,

        name: task.name,

        description: task.description,

        status: task.status,

        priority: task.priority,

        progress: task.progress,

        dueDate: task.dueDate ? task.dueDate.toISOString() : null,

        displayOrder: task.displayOrder,

        isMilestone: task.isMilestone,

        estimatedHours: task.estimatedHours,

        actualHours: task.actualHours,

        assignee: task.assignedTo
          ? {
              id: task.assignedTo.id,
              firstName: task.assignedTo.firstName,
              lastName: task.assignedTo.lastName,
              avatarUrl: task.assignedTo.avatarUrl,
            }
          : null,
      })),
    ),
  };
}
