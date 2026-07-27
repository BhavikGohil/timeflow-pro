import { TimeApprovalStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface Props {
  id: string;
  rejectedById: string;
  reason: string;
}

export async function rejectTimesheet({ id, rejectedById, reason }: Props) {
  const entry = await prisma.timeEntry.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });

  if (!entry) {
    throw new Error("Timesheet not found.");
  }

  if (entry.locked) {
    throw new Error("Locked timesheets cannot be rejected.");
  }

  if (entry.approvalStatus !== TimeApprovalStatus.PENDING) {
    throw new Error("Only pending timesheets can be rejected.");
  }

  return prisma.timeEntry.update({
    where: {
      id,
    },
    data: {
      approvalStatus: TimeApprovalStatus.REJECTED,
      rejectedAt: new Date(),
      rejectionReason: reason,
      approvedById: rejectedById,
    },
  });
}
