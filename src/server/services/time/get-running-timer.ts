"use server";

import { prisma } from "@/lib/prisma";

export async function getRunningTimer(userId: string) {
  const timer = await prisma.timeEntry.findFirst({
    where: {
      userId,
      endTime: null,
      deletedAt: null,
    },
    include: {
      project: {
        select: {
          id: true,
          name: true,
        },
      },
      task: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      startTime: "desc",
    },
  });

  if (!timer) {
    return null;
  }

  let durationSeconds = timer.durationSeconds;

  if (timer.status === "RUNNING" && timer.lastResumedAt) {
    durationSeconds += Math.floor(
      (Date.now() - timer.lastResumedAt.getTime()) / 1000,
    );
  }

  return {
    id: timer.id,
    status: timer.status,
    durationSeconds,
    project: timer.project,
    task: timer.task,
    projectId: timer.projectId,
    taskId: timer.taskId,
  };
}