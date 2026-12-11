
import { prisma } from "@/lib/prisma";

export interface TimesheetApprovalHistory {
  id: string;
  approvalStatus: string;
  approvedAt: Date | null;
  rejectedAt: Date | null;
  rejectionReason: string | null;
  locked: boolean;

  approvedBy: {
    id: string;
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
  } | null;
}

export async function getTimesheetApprovalHistory(
  timeEntryId: string,
): Promise<TimesheetApprovalHistory> {
  const entry = await prisma.timeEntry.findFirst({
    where: {
      id: timeEntryId,
      deletedAt: null,
    },
    select: {
      id: true,
      approvalStatus: true,
      approvedAt: true,
      rejectedAt: true,
      rejectionReason: true,
      locked: true,
      approvedBy: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          avatarUrl: true,
        },
      },
    },
  });

  if (!entry) {
    throw new Error("Timesheet not found.");
  }

  return entry;
}
