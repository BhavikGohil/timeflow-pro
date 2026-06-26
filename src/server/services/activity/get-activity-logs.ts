import { prisma } from "@/lib/prisma";

export interface GetActivityLogsParams {
  page?: number;
  limit?: number;
  search?: string;
  action?: string;
  userId?: string;
  from?: string;
  to?: string;
}

export async function getActivityLogs(params: GetActivityLogsParams) {
  const page = params.page ?? 1;
  const limit = params.limit ?? 20;
  const skip = (page - 1) * limit;

  const where = {
    ...(params.search && {
      description: {
        contains: params.search,
        mode: "insensitive" as const,
      },
    }),

    ...(params.action && {
      action: params.action,
    }),

    ...(params.userId && {
      userId: params.userId,
    }),

    ...((params.from || params.to) && ({
      createdAt: {
        ...(params.from && {
          gte: new Date(params.from),
        }),
        ...(params.to && {
          lte: new Date(params.to),
        }),
      },
    })),
  };

  const [logs, total] = await Promise.all([
    prisma.activityLog.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      skip,
      take: limit,
    }),

    prisma.activityLog.count({
      where,
    }),
  ]);

  return {
    items: logs.map((log) => ({
      id: log.id,
      userId: log.userId,
      entityType: log.entityType,
      entityId: log.entityId,
      action: log.action,
      description: log.description,
      createdAt: log.createdAt.toISOString(),
      user: log.user,
    })),

    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}