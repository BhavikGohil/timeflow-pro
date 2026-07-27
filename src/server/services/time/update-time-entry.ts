"use server";

import { prisma } from "@/lib/prisma";

interface UpdateTimeEntryInput {
  id: string;

  description?: string;

  billable?: boolean;

  hourlyRate?: number | null;
}

export async function updateTimeEntry({ id, ...data }: UpdateTimeEntryInput) {
  return prisma.timeEntry.update({
    where: {
      id,
    },
    data,
  });
}
