import { prisma } from "@/lib/prisma";

export async function getUserActivity(userId: string) {
  try {
    return await prisma.activity_logs.findMany({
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
