import { TaskStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import { getLast30DaysRange } from "./date-range";

export async function getCompletedTasks() {
  const { startDate, endDate } = getLast30DaysRange();

  return prisma.task.findMany({
    where: {
      status: TaskStatus.COMPLETED,

      updatedAt: {
        gte: startDate,
        lte: endDate,
      },
    },

    select: {
      updatedAt: true,
    },
  });
}
