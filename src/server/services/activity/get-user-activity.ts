import { prisma } from "@/lib/prisma";

export async function getUserActivity(
  userId: string,
) {
  return prisma.activityLog.findMany({
    where: {
      entityType: "USER",

      entityId: userId,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}