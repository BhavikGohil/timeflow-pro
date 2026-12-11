"use server";

import { TimeApprovalStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface Props {
  id: string;
  rejectedById: string;
  reason: string;
}

export async function rejectTimeEntry({ id, rejectedById, reason }: Props) {
  return prisma.timeEntry.update({
    where: {
      id,
    },

    data: {
      approvalStatus: TimeApprovalStatus.REJECTED,
      approvedById: rejectedById,
      rejectedAt: new Date(),
      rejectionReason: reason,
    },
  });
}
