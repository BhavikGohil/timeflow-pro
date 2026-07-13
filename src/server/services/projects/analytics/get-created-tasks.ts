import { prisma } from "@/lib/prisma";

import { getLast30DaysRange } from "./date-range";

export async function getCreatedTasks() {
  const { startDate, endDate } = getLast30DaysRange();

  return prisma.task.findMany({
    where: {
      createdAt: {
        gte: startDate,
        lte: endDate,
      },
    },
    select: {
      createdAt: true,
    },
  });
}
