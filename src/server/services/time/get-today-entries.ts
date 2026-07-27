import { prisma } from "@/lib/prisma";

export async function getTodayEntries(userId: string) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  return prisma.timeEntry.findMany({
    where: {
      userId,
      deletedAt: null,
      startTime: {
        gte: start,
      },
    },
    include: {
      project: true,
      task: true,
    },
    orderBy: {
      startTime: "desc",
    },
  });
}
