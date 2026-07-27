"use server";

import { prisma } from "@/lib/prisma";

export async function getTimeEntry(id: string) {
  return prisma.timeEntry.findUnique({
    where: {
      id,
    },
    include: {
      user: true,
      project: true,
      task: true,
      breaks: {
        orderBy: {
          startedAt: "asc",
        },
      },
    },
  });
}
