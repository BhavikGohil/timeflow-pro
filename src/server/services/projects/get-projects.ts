import { Prisma, ProjectStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface GetProjectsParams {
  page: number;
  limit: number;

  search?: string;

  clientId?: string;

  status?: ProjectStatus;

  deleted?: boolean;

  sortBy?: string;

  sortOrder?: "asc" | "desc";
}

export async function getProjects({
  page,
  limit,
  search,
  clientId,
  status,
  deleted,
  sortBy = "createdAt",
  sortOrder = "desc",
}: GetProjectsParams) {
  const skip = (page - 1) * limit;

  const where: Prisma.ProjectWhereInput = {
    deletedAt: deleted ? { not: null } : null,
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
        projectCode: {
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
      {
        client: {
          name: {
            contains: search,
            mode: "insensitive",
          },
        },
      },
    ];
  }

  if (clientId) {
    where.clientId = clientId;
  }

  if (status) {
    where.status = status;
  }

  const allowedSortFields = new Set([
    "projectCode",
    "name",
    "estimatedHours",
    "budget",
    "status",
    "createdAt",
    "updatedAt",
  ]);

  const orderBy: Prisma.ProjectOrderByWithRelationInput =
    sortBy && allowedSortFields.has(sortBy)
      ? { [sortBy]: sortOrder }
      : { createdAt: "desc" };

  const [total, projects] = await prisma.$transaction([
    prisma.project.count({
      where,
    }),

    prisma.project.findMany({
      where,

      skip,

      take: limit,

      orderBy,

      include: {
        client: {
          select: {
            id: true,
            name: true,
          },
        },

        _count: {
          select: {
            tasks: true,
            members: true,
          },
        },
      },
    }),
  ]);

  return {
    items: projects,

    pagination: {
      page,

      limit,

      total,

      totalPages: Math.ceil(total / limit),
    },
  };
}
