"use server";

import { TimeApprovalStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export async function getPendingApprovals() {
  return prisma.timeEntry.findMany({
    where: {
      approvalStatus: TimeApprovalStatus.PENDING,
      deletedAt: null,
    },
    include: {
      project: true,
      task: true,
      user: true,
    },
    orderBy: {
      startTime: "desc",
    },
  });
}
