"use server";

import { prisma } from "@/lib/prisma";

export async function getActiveTimer(userId: string) {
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

  let elapsedSeconds = timer.durationSeconds;

  if (timer.status === "RUNNING" && timer.lastResumedAt) {
    elapsedSeconds += Math.floor(
      (Date.now() - timer.lastResumedAt.getTime()) / 1000,
    );
  }

  return {
    id: timer.id,
    status: timer.status,

    durationSeconds: timer.durationSeconds,
    elapsedSeconds,

    projectId: timer.project.id,
    projectName: timer.project.name,

    taskId: timer.task?.id ?? null,
    taskName: timer.task?.name ?? null,
  };
}
