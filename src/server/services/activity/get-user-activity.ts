import { prisma } from "@/lib/prisma";

export async function getUserActivity(userId: string) {
  try {
    return await prisma.activityLog.findMany({
      where: {
        entityType: "USER",
        entityId: userId,
      },
      include: {
        user: true,
      },
    });
  } catch (e) {
    console.error(e);
    throw e;
  }
}
