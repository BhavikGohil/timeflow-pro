"use server";

import { prisma } from "@/lib/prisma";

interface StartTimerInput {
  projectId: string;
  taskId?: string;
  userId: string;
  description?: string;
}

export async function startTimer(input: StartTimerInput) {
  // Prevent multiple running timers
  const runningTimer = await prisma.timeEntry.findFirst({
    where: {
      userId: input.userId,
      status: "RUNNING",
    },
  });

  if (runningTimer) {
    throw new Error("A timer is already running.");
  }

  return prisma.timeEntry.create({
    data: {
      projectId: input.projectId,
      taskId: input.taskId,
      userId: input.userId,
      description: input.description,
      startTime: new Date(),
      status: "RUNNING",
      source: "TIMER",
    },
  });
}
