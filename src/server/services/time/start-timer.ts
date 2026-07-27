"use server";

import { prisma } from "@/lib/prisma";

interface StartTimerInput {
  projectId: string;
  taskId?: string;
  userId: string;
  description?: string;
  billable?: boolean;
}

export async function startTimer(input: StartTimerInput) {
  const running = await prisma.timeEntry.findFirst({
    where: {
      userId: input.userId,
      status: "RUNNING",
    },
  });

  if (running) {
    throw new Error("You already have a running timer.");
  }

  const now = new Date();

  const entry = await prisma.timeEntry.create({
    data: {
      projectId: input.projectId,
      taskId: input.taskId,
      userId: input.userId,
      description: input.description,
      startTime: now,
      lastResumedAt: now,
      status: "RUNNING",
      source: "TIMER",
      billable: input.billable ?? true,
    },
    include: {
      project: true,
      task: true,
    },
  });

  return {
    ...entry,
    project: {
      ...entry.project,
      budget:
        entry.project.budget != null
          ? Number(entry.project.budget)
          : null,
    },
  };
}