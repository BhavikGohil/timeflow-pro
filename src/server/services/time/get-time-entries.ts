"use server";

import { prisma } from "@/lib/prisma";

interface GetTimeEntriesInput {
  userId: string;
  page: number;
  limit: number;
}

export async function getTimeEntries({
  userId,
  page,
  limit,
}: GetTimeEntriesInput) {
  const where = {
    userId,
    deletedAt: null,
  };

  const [entries, totalCount] = await Promise.all([
    prisma.timeEntry.findMany({
      where,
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
      skip: (page - 1) * limit,
      take: limit,
    }),

    prisma.timeEntry.count({
      where,
    }),
  ]);

  const data = entries.map((entry) => ({
    id: entry.id,
    startTime: entry.startTime,
    endTime: entry.endTime,
    durationSeconds: entry.durationSeconds,
    status: entry.status,
    billable: entry.billable,

    projectId: entry.project.id,
    projectName: entry.project.name,

    taskId: entry.task?.id ?? null,
    taskName: entry.task?.name ?? null,
  }));

  return {
    data,
    totalCount,
    page,
    limit,
    totalPages: Math.ceil(totalCount / limit),
  };
}