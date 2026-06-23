import {
  Prisma,
  UserRole,
} from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface UserFilters {
  search?: string;
  role?: UserRole;
  departmentId?: string;
  page?: number;
  limit?: number;
}

export async function getUsers(
  filters: UserFilters,
) {
  const page = filters.page ?? 1;
  const limit = filters.limit ?? 10;
  const skip = (page - 1) * limit;

  const where: Prisma.UserWhereInput = {
    ...(filters.search && {
      OR: [
        {
          firstName: {
            contains: filters.search,
            mode: Prisma.QueryMode.insensitive,
          },
        },
        {
          lastName: {
            contains: filters.search,
            mode: Prisma.QueryMode.insensitive,
          },
        },
        {
          email: {
            contains: filters.search,
            mode: Prisma.QueryMode.insensitive,
          },
        },
      ],
    }),

    ...(filters.role && {
      role: filters.role,
    }),

    ...(filters.departmentId && {
      departmentId: filters.departmentId,
    }),
  };

  const [items, total] =
    await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: "desc",
        },
      }),

      prisma.user.count({
        where,
      }),
    ]);

  return {
    items,
    total,
    page,
    limit,
  };
}