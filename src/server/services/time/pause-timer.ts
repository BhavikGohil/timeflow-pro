"use server";

import { prisma } from "@/lib/prisma";

interface PauseTimerInput {
  id: string;
  userId: string;
}

export async function pauseTimer({
  id,
  userId,
}: PauseTimerInput) {
  const timer = await prisma.timeEntry.findUnique({
    where: { id },
  });

  if (!timer) {
    throw new Error("Timer not found.");
  }

  // Authorization
  if (timer.userId !== userId) {
    throw new Error("You are not authorized to pause this timer.");
  }

  if (timer.status !== "RUNNING") {
    return timer;
  }

  if (!timer.lastResumedAt) {
    throw new Error("Invalid timer state.");
  }

  const now = new Date();

  const elapsed = Math.floor(
    (now.getTime() - timer.lastResumedAt.getTime()) / 1000,
  );

  // Start break
  await prisma.timeEntryBreak.create({
    data: {
      timeEntryId: id,
      startedAt: now,
    },
  });

  // Pause timer
  const updatedTimer = await prisma.timeEntry.update({
    where: { id },
    data: {
      durationSeconds: timer.durationSeconds + elapsed,
      lastResumedAt: null,
      status: "PAUSED",
    },
  });

  // Optional activity log
  await prisma.activityLog.create({
    data: {
      entityType: "TIME_ENTRY",
      entityId: id,
      action: "PAUSE",
      description: "Paused time tracker.",
      performedBy: userId,
      userId,
    },
  });

  return updatedTimer;
}