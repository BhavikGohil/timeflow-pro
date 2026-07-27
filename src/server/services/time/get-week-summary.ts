"use server";

import { startOfWeek } from "date-fns";
import { prisma } from "@/lib/prisma";

export async function getWeekSummary(userId: string) {
  const entries = await prisma.timeEntry.findMany({
    where: {
      userId,
      startTime: {
        gte: startOfWeek(new Date()),
      },
      deletedAt: null,
    },
  });

  const seconds = entries.reduce((sum, item) => sum + item.durationSeconds, 0);

  return {
    entries,
    seconds,
  };
}
