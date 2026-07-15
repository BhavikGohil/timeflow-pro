import { startOfDay, startOfMonth, startOfWeek } from "date-fns";

import { prisma } from "@/lib/prisma";

export async function getActivitySummary() {
  const now = new Date();

  const today = startOfDay(now);

  const week = startOfWeek(now, {
    weekStartsOn: 1,
  });

  const month = startOfMonth(now);

  const [totalActivities, todayActivities, weekActivities, monthActivities] =
    await Promise.all([
      prisma.projectActivity.count(),

      prisma.projectActivity.count({
        where: {
          createdAt: {
            gte: today,
          },
        },
      }),

      prisma.projectActivity.count({
        where: {
          createdAt: {
            gte: week,
          },
        },
      }),

      prisma.projectActivity.count({
        where: {
          createdAt: {
            gte: month,
          },
        },
      }),
    ]);

  return {
    totalActivities,

    todayActivities,

    weekActivities,

    monthActivities,
  };
}
