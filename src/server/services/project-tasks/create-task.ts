import { prisma } from "@/lib/prisma";

import { CreateProjectTaskInput } from "@/features/projects/tasks/types/task.type";

interface CreateTaskOptions {
  projectId: string;

  data: CreateProjectTaskInput;
}

export async function createTask({ projectId, data }: CreateTaskOptions) {
  return prisma.task.create({
    data: {
      projectId,

      name: data.name,

      description: data.description,

      priority: data.priority,

      status: data.status,

      estimatedHours: data.estimatedHours,

      assignedToId: data.assignedToId,

      createdById: data.createdById,
    },

    include: {
      assignedTo: true,

      createdBy: true,
    },
  });
}
