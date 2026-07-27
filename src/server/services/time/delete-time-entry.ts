"use server";

import { prisma } from "@/lib/prisma";

interface DeleteTimeEntryInput {
  id: string;
  deletedBy: string;
}

export async function deleteTimeEntry({
  id,
  deletedBy,
}: DeleteTimeEntryInput) {
  // Find the time entry with related user/project/task
  const entry = await prisma.timeEntry.findUnique({
    where: { id },
    include: {
      user: true,
      project: true,
      task: true,
    },
  });

  if (!entry) {
    throw new Error("Time entry not found.");
  }

  // Permission check
  // Allow only:
  // 1. Owner of the time entry
  // 2. (Later) HR/Admin/Manager
  if (entry.userId !== deletedBy) {
    throw new Error("You are not authorized to delete this time entry.");
  }

  // Soft delete
  const deletedEntry = await prisma.timeEntry.update({
    where: { id },
    data: {
      deletedAt: new Date(),
    },
  });

  // Activity log
  await prisma.activityLog.create({
    data: {
      entityType: "TIME_ENTRY",
      entityId: id,
      action: "DELETE",
      description: `Deleted time entry for project "${entry.project.name}"${
        entry.task ? ` / task "${entry.task.name}"` : ""
      }.`,
      performedBy: deletedBy,
      userId: deletedBy,
    },
  });

  return deletedEntry;
}