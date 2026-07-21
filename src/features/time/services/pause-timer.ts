"use server";

import { prisma } from "@/lib/prisma";

export async function pauseTimer(id: string) {
  const timer = await prisma.timeEntry.findUnique({
    where: { id },
  });

  if (!timer) {
    throw new Error("Timer not found.");
  }

  if (timer.status !== "RUNNING") {
    return timer;
  }

  const durationSeconds = Math.floor(
    (Date.now() - timer.startTime.getTime()) / 1000,
  );

  return prisma.timeEntry.update({
    where: {
      id,
    },
    data: {
      durationSeconds,
      endTime: new Date(),
      status: "PAUSED",
    },
  });
}
