import { prisma } from "@/lib/prisma";

interface CreateActivityLogParams {
  userId?: string;
  action: string;
  entityType: string;
  entityId?: string;
  description?: string;
  performedBy: string;
}

export async function createActivityLog({
  userId,
  action,
  entityType,
  entityId,
  description,
  performedBy,
}: CreateActivityLogParams) {
  return prisma.activityLog.create({
    data: {
      action,
      entityType,
      entityId,
      description,
      performedBy,

      ...(userId && {
        user: {
          connect: {
            id: userId,
          },
        },
      }),
    },
  });
}
