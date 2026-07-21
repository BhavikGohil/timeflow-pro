"use server";

import { prisma } from "@/lib/prisma";

export async function resumeTimer(id: string) {
  const timer = await prisma.timeEntry.findUnique({
    where: {
      id,
    },
  });

  if (!timer) {
    throw new Error("Timer not found.");
  }

  if (timer.status !== "PAUSED") {
    return timer;
  }

  return prisma.timeEntry.update({
    where: {
      id,
    },
    data: {
      startTime: new Date(),
      endTime: null,
      status: "RUNNING",
    },
  });
}
