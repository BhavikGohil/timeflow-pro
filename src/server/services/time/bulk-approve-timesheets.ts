import { TimeApprovalStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface Props {
  ids: string[];
  approvedById: string;
}

export async function bulkApproveTimesheets({ ids, approvedById }: Props) {
  if (ids.length === 0) {
    return {
      count: 0,
    };
  }

  const result = await prisma.timeEntry.updateMany({
    where: {
      id: {
        in: ids,
      },
      deletedAt: null,
      locked: false,
      approvalStatus: TimeApprovalStatus.PENDING,
    },
    data: {
      approvalStatus: TimeApprovalStatus.APPROVED,
      approvedAt: new Date(),
      approvedById,
      locked: true,
    },
  });

  return {
    count: result.count,
  };
}
