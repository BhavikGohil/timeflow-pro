import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface GetDepartmentsParams {
  page: number;
  limit: number;
  search?: string;
  deleted?: boolean;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export async function getDepartments({
  page,
  limit,
  search,
  deleted,
  sortBy = "createdAt",
  sortOrder = "desc",
}: GetDepartmentsParams) {
  const skip = (page - 1) * limit;

  const where: Prisma.DepartmentWhereInput = {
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
        code: {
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

  const allowedSortFields = new Set([
    "name",
    "code",
    "createdAt",
    "updatedAt",
  ]);

  const orderBy: Prisma.DepartmentOrderByWithRelationInput =
    sortBy && allowedSortFields.has(sortBy)
      ? { [sortBy]: sortOrder }
      : { createdAt: "desc" };

  const [total, departments] = await prisma.$transaction([
    prisma.department.count({
      where,
    }),

    prisma.department.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      include: {
        _count: {
          select: {
            users: true,
          },
        },
      },
    }),
  ]);

  return {
    items: departments,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}