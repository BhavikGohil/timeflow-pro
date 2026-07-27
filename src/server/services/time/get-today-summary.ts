"use server";

import { startOfDay } from "date-fns";
import { prisma } from "@/lib/prisma";

export async function getTodaySummary(userId: string) {
  const entries = await prisma.timeEntry.findMany({
    where: {
      userId,
      startTime: {
        gte: startOfDay(new Date()),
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
