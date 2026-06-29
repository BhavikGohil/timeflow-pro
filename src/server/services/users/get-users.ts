import { Prisma, UserRole, UserStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export interface GetUsersParams {
  page?: number;
  limit?: number;
  search?: string;
  departmentName?: string;
  role?: UserRole;
  status?: UserStatus;
  createdFrom?: string;
  createdTo?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}
export async function getUsers({
  page = 1,
  limit = 10,
  search,
  role,
  departmentName,
  status,
  createdFrom,
  createdTo,
  sortBy = "createdAt",
  sortOrder = "desc",
}: GetUsersParams) {
  const skip = (page - 1) * limit;
  const allowedSortFields = [
    "firstName",
    "lastName",
    "email",
    "employeeCode",
    "role",
    "status",
    "createdAt",
    "department",
  ] as const;
  const sortField = allowedSortFields.includes(
    sortBy as (typeof allowedSortFields)[number],
  )
    ? sortBy
    : "createdAt";
  const where: Prisma.UserWhereInput = {
    deletedAt: null,
  };

  /*
   * Search
   */
  if (search) {
    where.OR = [
      {
        firstName: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        lastName: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        email: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        employeeCode: {
          contains: search,
          mode: "insensitive",
        },
      },
    ];
  }

  /*
   * Department
   */
  if (departmentName) {
    where.department = {
      is: {
        name: {
          contains: departmentName,
          mode: "insensitive",
        },
      },
    };
  }

  /*
   * Role
   */
  if (role) {
    where.role = role;
  }

  /*
   * Status
   */
  if (status) {
    where.status = status;
  }

  /*
   * Created Date
   */
  if (createdFrom || createdTo) {
    where.createdAt = {};

    if (createdFrom) {
      where.createdAt.gte = new Date(createdFrom);
    }

    if (createdTo) {
      where.createdAt.lte = new Date(createdTo);
    }
  }

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take: limit,
      include: {
        department: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
      },
      orderBy:
        sortField === "department"
          ? {
              department: {
                name: sortOrder,
              },
            }
          : {
              [sortField]: sortOrder,
            },
    }),

    prisma.user.count({
      where,
    }),
  ]);

  return {
    users,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}
