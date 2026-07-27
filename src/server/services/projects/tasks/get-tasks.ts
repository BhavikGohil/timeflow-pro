import { Prisma, TaskPriority, TaskStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface GetTasksOptions {
  projectId: string;

  search?: string;

  status?: TaskStatus;

  priority?: TaskPriority;

  assignedToId?: string;

  page?: number;

  limit?: number;
}

export async function getTasks({
  projectId,
  search,
  status,
  priority,
  assignedToId,
  page = 1,
  limit = 20,
}: GetTasksOptions) {
  const where: Prisma.TaskWhereInput = {
    projectId,
    deletedAt: null,
  };

  if (search) {
    where.OR = [
      {
        name: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        description: {
          contains: search,
          mode: "insensitive",
        },
      },
    ];
  }

  if (status) {
    where.status = status;
  }

  if (priority) {
    where.priority = priority;
  }

  if (assignedToId) {
    where.assignedToId = assignedToId;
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
            avatarUrl: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      skip: (page - 1) * limit,
      take: limit,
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
