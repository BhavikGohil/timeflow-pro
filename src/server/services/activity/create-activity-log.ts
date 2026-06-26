import { prisma } from "@/lib/prisma";

interface CreateActivityLogParams {
  userId?: string;
  action: string;
  entityType: string;
  entityId?: string;
  description: string;
}

export async function createActivityLog({
  userId,
  action,
  entityType,
  entityId,
  description,
  
}: CreateActivityLogParams) {
  return prisma.activityLog.create({
    data: {
      userId,
      action,
      entityType,
      entityId,
      description,
    },
  });
}