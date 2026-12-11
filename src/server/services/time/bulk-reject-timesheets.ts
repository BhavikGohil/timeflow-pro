"use server";

import { TimeApprovalStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface Props {
  ids: string[];
  rejectedById: string;
  reason: string;
}

export async function bulkRejectTimesheets({
  ids,
  rejectedById,
  reason,
}: Props) {
  if (ids.length === 0) {
    throw new Error("No timesheets selected.");
  }

  const result = await prisma.timeEntry.updateMany({
    where: {
      id: {
        in: ids,
      },
      deletedAt: null,
      approvalStatus: TimeApprovalStatus.PENDING,
    },

    data: {
      approvalStatus: TimeApprovalStatus.REJECTED,
      rejectedAt: new Date(),
      rejectionReason: reason,
      locked: false,
    },
  });

  return {
    count: result.count,
    rejectedById,
  };
}
