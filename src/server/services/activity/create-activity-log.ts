import { prisma } from "@/lib/prisma";

interface CreateActivityLogInput {
  entityType: string;
  entityId: string;

  action: string;

  description?: string;

  performedBy: string;
}

export async function createActivityLog(
  data: CreateActivityLogInput,
) {
  return prisma.activityLog.create({
    data,
  });
}