import { prisma } from "@/lib/prisma";

export async function getWeekEntries(userId: string) {
  const today = new Date();

  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  weekStart.setHours(0, 0, 0, 0);

  return prisma.timeEntry.findMany({
    where: {
      userId,
      deletedAt: null,
      startTime: {
        gte: weekStart,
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
