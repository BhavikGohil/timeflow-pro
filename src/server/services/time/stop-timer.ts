"use server";

import { prisma } from "@/lib/prisma";
import { TimeEntryStatus } from "@prisma/client";

interface StopTimerInput {
  id: string;
  userId: string;
}

export async function stopTimer({ id, userId }: StopTimerInput) {
  const timer = await prisma.timeEntry.findUnique({
    where: { id },
    include: {
      project: true,
      task: true,
    },
  });

  if (!timer) {
    throw new Error("Timer not found.");
  }

  // Authorization
  if (timer.userId !== userId) {
    throw new Error("You are not authorized to stop this timer.");
  }

  if (timer.status === TimeEntryStatus.COMPLETED) {
    return timer;
  }

  const now = new Date();

  let durationSeconds = timer.durationSeconds;

  if (timer.status === "RUNNING" && timer.lastResumedAt) {
    durationSeconds += Math.floor(
      (now.getTime() - timer.lastResumedAt.getTime()) / 1000,
    );
  }

  const stoppedTimer = await prisma.timeEntry.update({
    where: { id },
    data: {
      endTime: now,
      durationSeconds,
      lastResumedAt: null,
      status: TimeEntryStatus.COMPLETED,
    },
  });

  await prisma.activityLog.create({
    data: {
      entityType: "TIME_ENTRY",
      entityId: id,
      action: "STOP",
      description: `Stopped timer for project "${timer.project.name}"${
        timer.task ? ` / task "${timer.task.name}"` : ""
      }.`,
      performedBy: userId,
      userId,
    },
  });

  return stoppedTimer;
}
