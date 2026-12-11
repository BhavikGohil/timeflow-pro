// "use server";

// import { prisma } from "@/lib/prisma";

// interface UpdateTimeEntryInput {
//   id: string;

//   description?: string;

//   billable?: boolean;

//   hourlyRate?: number | null;
// }

// export async function updateTimeEntry({ id, ...data }: UpdateTimeEntryInput) {
//   return prisma.timeEntry.update({
//     where: {
//       id,
//     },
//     data,
//   });
// }

"use server";

import { TimeApprovalStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface UpdateTimeEntryInput {
  id: string;
  description?: string;
  billable?: boolean;
  hourlyRate?: number | null;
}

export async function updateTimeEntry({ id, ...data }: UpdateTimeEntryInput) {
  const entry = await prisma.timeEntry.findUnique({
    where: {
      id,
    },
    select: {
      id: true,
      locked: true,
      deletedAt: true,
      approvalStatus: true,
    },
  });

  if (!entry || entry.deletedAt) {
    throw new Error("Time entry not found.");
  }

  if (entry.locked) {
    throw new Error("Locked time entries cannot be edited.");
  }

  if (entry.approvalStatus === TimeApprovalStatus.APPROVED) {
    throw new Error("Approved time entries cannot be edited.");
  }

  return prisma.timeEntry.update({
    where: {
      id,
    },
    data,
  });
}
