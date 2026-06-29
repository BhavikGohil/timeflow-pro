import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface GetClientsParams {
  page: number;
  limit: number;
  search?: string;
  deleted?: boolean;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export async function getClients({
  page,
  limit,
  search,
  deleted,
  sortBy = "createdAt",
  sortOrder = "desc",
}: GetClientsParams) {
  const skip = (page - 1) * limit;

  const where: Prisma.ClientWhereInput = {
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
        contactPerson: {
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
        phone: {
          contains: search,
          mode: "insensitive",
        },
      },
    ];
  }

  const allowedSortFields = new Set([
    "name",
    "contactPerson",
    "email",
    "phone",
    "createdAt",
    "updatedAt",
  ]);

  const orderBy: Prisma.ClientOrderByWithRelationInput =
    sortBy && allowedSortFields.has(sortBy)
      ? { [sortBy]: sortOrder }
      : { createdAt: "desc" };

  const [total, clients] = await prisma.$transaction([
    prisma.client.count({
      where,
    }),

    prisma.client.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      include: {
        _count: {
          select: {
            projects: true,
          },
        },
      },
    }),
  ]);

  return {
    items: clients,

    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}