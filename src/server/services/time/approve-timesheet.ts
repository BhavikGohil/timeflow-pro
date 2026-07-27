"use server";

import { prisma } from "@/lib/prisma";

interface Props {
  id: string;
  approvedById: string;
}

export async function approveTimesheet({ id, approvedById }: Props) {
  return prisma.timeEntry.update({
    where: {
      id,
    },

    data: {
      approvalStatus: "APPROVED",
      approvedAt: new Date(),
      approvedById,
      locked: true,
    },
  });
}
