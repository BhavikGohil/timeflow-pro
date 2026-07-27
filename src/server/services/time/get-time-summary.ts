import { prisma } from "@/lib/prisma";

interface Summary {
  todaySeconds: number;
  weekSeconds: number;
  monthSeconds: number;
  billableSeconds: number;
}

export async function getTimeSummary(userId: string): Promise<Summary> {
  const now = new Date();

  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);

  const weekStart = new Date(todayStart);
  weekStart.setDate(todayStart.getDate() - todayStart.getDay());

  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const [today, week, month, billable] = await Promise.all([
    prisma.timeEntry.aggregate({
      where: {
        userId,
        deletedAt: null,
        startTime: {
          gte: todayStart,
        },
      },
      _sum: {
        durationSeconds: true,
      },
    }),

    prisma.timeEntry.aggregate({
      where: {
        userId,
        deletedAt: null,
        startTime: {
          gte: weekStart,
        },
      },
      _sum: {
        durationSeconds: true,
      },
    }),

    prisma.timeEntry.aggregate({
      where: {
        userId,
        deletedAt: null,
        startTime: {
          gte: monthStart,
        },
      },
      _sum: {
        durationSeconds: true,
      },
    }),

    prisma.timeEntry.aggregate({
      where: {
        userId,
        deletedAt: null,
        billable: true,
      },
      _sum: {
        durationSeconds: true,
      },
    }),
  ]);

  return {
    todaySeconds: today._sum.durationSeconds ?? 0,
    weekSeconds: week._sum.durationSeconds ?? 0,
    monthSeconds: month._sum.durationSeconds ?? 0,
    billableSeconds: billable._sum.durationSeconds ?? 0,
  };
}
