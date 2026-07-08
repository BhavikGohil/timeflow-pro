import { prisma } from "@/lib/prisma";

import type { TaskFormData } from "@/features/tasks/schemas/task-schema";

interface Props {
  taskId: string;
  data: Partial<TaskFormData>;
}

export async function updateTask({ taskId, data }: Props) {
  const updateData = {
    ...(data.name !== undefined && {
      name: data.name,
    }),

    ...(data.description !== undefined && {
      description: data.description,
    }),

    ...(data.status !== undefined && {
      status: data.status,
      completedAt: data.status === "COMPLETED" ? new Date() : null,
    }),

    ...(data.priority !== undefined && {
      priority: data.priority,
    }),

    ...(data.progress !== undefined && {
      progress: data.progress,
    }),

    ...(data.estimatedHours !== undefined && {
      estimatedHours: data.estimatedHours,
    }),

    ...(data.actualHours !== undefined && {
      actualHours: data.actualHours,
    }),

    ...(data.startDate !== undefined && {
      startDate: data.startDate ? new Date(data.startDate) : null,
    }),

    ...(data.dueDate !== undefined && {
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
    }),

    ...(data.assignedToId !== undefined && {
      assignedToId: data.assignedToId,
    }),
  };

  return prisma.task.update({
    where: {
      id: taskId,
    },
    data: updateData,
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
