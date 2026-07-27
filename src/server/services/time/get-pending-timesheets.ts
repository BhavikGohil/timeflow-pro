"use server";

import { prisma } from "@/lib/prisma";

export async function getPendingTimesheets() {
  return prisma.timeEntry.findMany({
    where: {
      approvalStatus: "PENDING",
      status: "COMPLETED",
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

      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          employeeCode: true,
        },
      },
    },

    orderBy: {
      startTime: "desc",
    },
  });
}
