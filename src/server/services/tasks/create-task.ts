import { prisma } from "@/lib/prisma";

import type { TaskFormData } from "@/features/tasks/schemas/task-schema";

interface Props {
  projectId: string;
  data: TaskFormData;
}

export async function createTask({ projectId, data }: Props) {
  const displayOrder = await prisma.task.count({
    where: {
      projectId,
      deletedAt: null,
    },
  });

  return prisma.task.create({
    data: {
      projectId,

      name: data.name,

      description: data.description || null,

      status: data.status,

      priority: data.priority,

      progress: data.progress,

      estimatedHours: data.estimatedHours,

      actualHours: data.actualHours,

      startDate: data.startDate ? new Date(data.startDate) : null,

      dueDate: data.dueDate ? new Date(data.dueDate) : null,

      assignedToId: data.assignedToId,

      displayOrder: displayOrder + 1,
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

      createdBy: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    },
  });
}
