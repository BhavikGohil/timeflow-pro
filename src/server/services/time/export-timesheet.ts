"use server";

import { prisma } from "@/lib/prisma";

interface Props {
  userId: string;
  startDate?: Date;
  endDate?: Date;
}

export async function exportTimesheet({ userId, startDate, endDate }: Props) {
  return prisma.timeEntry.findMany({
    where: {
      userId,
      deletedAt: null,
      ...(startDate && {
        startTime: {
          gte: startDate,
        },
      }),
      ...(endDate && {
        startTime: {
          lte: endDate,
        },
      }),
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
