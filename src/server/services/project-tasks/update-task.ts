import { prisma } from "@/lib/prisma";

import { UpdateProjectTaskInput } from "@/features/projects/tasks/types/task.type";

interface UpdateTaskOptions {
  projectId: string;
  taskId: string;
  data: UpdateProjectTaskInput;
}

export async function updateTask({
  projectId,
  taskId,
  data,
}: UpdateTaskOptions) {
  return prisma.task.update({
    where: {
      id: taskId,
    },
    data: {
      projectId,

      name: data.name,

      description: data.description,

      priority: data.priority,

      status: data.status,

      estimatedHours: data.estimatedHours,

      assignedToId: data.assignedToId,

      updatedBy: data.updatedBy,
    },
    include: {
      assignedTo: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
}