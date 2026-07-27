"use server";

import { prisma } from "@/lib/prisma";

interface Props {
  id: string;
  unlockedById: string;
}

export async function unlockTimesheet({
  id,
  unlockedById,
}: Props) {
  const entry = await prisma.timeEntry.findFirst({
    where: {
      id,
      deletedAt: null,
    },
    include: {
      project: true,
      task: true,
    },
  });

  if (!entry) {
    throw new Error("Timesheet not found.");
  }

  const unlockedEntry = await prisma.timeEntry.update({
    where: {
      id,
    },
    data: {
      locked: false,
    },
  });

  // Activity log
  await prisma.activityLog.create({
    data: {
      entityType: "TIME_ENTRY",
      entityId: id,
      action: "UNLOCK",
      description: `Unlocked timesheet for project "${entry.project.name}"${
        entry.task ? ` / task "${entry.task.name}"` : ""
      }.`,
      performedBy: unlockedById,
      userId: unlockedById,
    },
  });

  return unlockedEntry;
}