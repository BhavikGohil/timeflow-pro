"use server";

import { prisma } from "@/lib/prisma";

interface ResumeTimerInput {
  id: string;
  userId: string;
}

export async function resumeTimer({ id, userId }: ResumeTimerInput) {
  const timer = await prisma.timeEntry.findUnique({
    where: { id },
  });

  if (!timer) {
    throw new Error("Timer not found.");
  }

  // Authorization
  if (timer.userId !== userId) {
    throw new Error("You are not authorized to resume this timer.");
  }

  if (timer.status !== "PAUSED") {
    return timer;
  }

  return prisma.timeEntry.update({
    where: { id },
    data: {
      status: "RUNNING",
      lastResumedAt: new Date(),
    },
  });
}
