import { prisma } from "@/lib/prisma";

interface Input {
  userId: string;

  projectId: string;
  taskId?: string;

  description?: string;

  startTime: Date;
  endTime: Date;

  billable?: boolean;
}

export async function createTimeEntry({
  userId,
  projectId,
  taskId,
  description,
  startTime,
  endTime,
  billable = true,
}: Input) {
  const durationSeconds = Math.max(
    0,
    Math.floor((endTime.getTime() - startTime.getTime()) / 1000),
  );

  return prisma.timeEntry.create({
    data: {
      userId,
      projectId,
      taskId,
      description,
      startTime,
      endTime,
      durationSeconds,
      billable,
      status: "COMPLETED",
      source: "MANUAL",
    },
  });
}
