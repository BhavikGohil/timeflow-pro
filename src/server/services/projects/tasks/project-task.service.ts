import { Prisma, TaskPriority, TaskStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import {
  CreateProjectTaskInput,
  TaskFilters,
  UpdateProjectTaskInput,
} from "@/features/projects/tasks/types/task.type";

export async function getProjectTasks(projectId: string, filters: TaskFilters) {
  const page = filters.page ?? 1;
  const limit = filters.limit ?? 10;

  const where: Prisma.TaskWhereInput = {
    projectId,
    deletedAt: null,
  };

  if (filters.search) {
    where.OR = [
      {
        name: {
          contains: filters.search,
          mode: "insensitive",
        },
      },
      {
        description: {
          contains: filters.search,
          mode: "insensitive",
        },
      },
    ];
  }

  if (filters.status) {
    where.status = filters.status as TaskStatus;
  }

  if (filters.priority) {
    where.priority = filters.priority as TaskPriority;
  }

  if (filters.assignedToId) {
    where.assignedToId = filters.assignedToId;
  }

  const [items, total] = await Promise.all([
    prisma.task.findMany({
      where,
      include: {
        assignedTo: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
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
      skip: (page - 1) * limit,
      take: limit,
      orderBy: {
        createdAt: "desc",
      },
    }),

    prisma.task.count({
      where,
    }),
  ]);

  return {
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

export async function getProjectTask(projectId: string, taskId: string) {
  return prisma.task.findFirst({
    where: {
      id: taskId,
      projectId,
      deletedAt: null,
    },
    include: {
      assignedTo: true,
      createdBy: true,
    },
  });
}

export async function createProjectTask(
  projectId: string,
  data: CreateProjectTaskInput,
) {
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

export async function updateProjectTask(
  projectId: string,
  taskId: string,
  data: UpdateProjectTaskInput,
) {
  return prisma.task.update({
    where: {
      id: taskId,
    },
    data: {
      ...data,
      projectId,
    },
    include: {
      assignedTo: true,
      createdBy: true,
    },
  });
}

export async function deleteProjectTask(projectId: string, taskId: string) {
  await prisma.task.update({
    where: {
      id: taskId,
    },
    data: {
      deletedAt: new Date(),
    },
  });

  return {
    success: true,
  };
}
