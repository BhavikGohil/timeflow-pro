"use server";

import { prisma } from "@/lib/prisma";

interface Props {
  userId: string;
}

export async function getTimesheetSummary({ userId }: Props) {
  const entries = await prisma.timeEntry.findMany({
    where: {
      userId,
      deletedAt: null,
    },
    select: {
      durationSeconds: true,
      billable: true,
      approvalStatus: true,
    },
  });

  const totalHours =
    entries.reduce((sum, e) => sum + e.durationSeconds, 0) / 3600;

  const billableHours =
    entries
      .filter((e) => e.billable)
      .reduce((sum, e) => sum + e.durationSeconds, 0) / 3600;

  return {
    totalEntries: entries.length,
    totalHours,
    billableHours,
    pendingApprovals: entries.filter((e) => e.approvalStatus === "PENDING")
      .length,
  };
}
