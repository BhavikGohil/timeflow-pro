"use server";

import { TimeApprovalStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface Props {
  id: string;
  approvedById: string;
}

export async function approveTimeEntry({ id, approvedById }: Props) {
  return prisma.timeEntry.update({
    where: {
      id,
    },

    data: {
      approvalStatus: TimeApprovalStatus.APPROVED,
      approvedById,
      approvedAt: new Date(),
    },
  });
}
