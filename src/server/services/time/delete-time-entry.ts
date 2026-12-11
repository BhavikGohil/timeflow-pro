"use server";

import { prisma } from "@/lib/prisma";

interface DeleteTimeEntryInput {
  id: string;
  deletedBy: string;
}

export async function deleteTimeEntry({ id, deletedBy }: DeleteTimeEntryInput) {
  // Find the time entry with related user/project/task
  const entry = await prisma.timeEntry.findFirst({
    where: {
      id,
      deletedAt: null,
    },
    include: {
      user: true,
      project: true,
      task: true,
    },
  });

  if (!entry) {
    throw new Error("Time entry not found.");
  }

  if (entry.locked) {
    throw new Error("Locked time entries cannot be deleted.");
  }

  if (entry.approvalStatus === "APPROVED") {
    throw new Error("Approved time entries cannot be deleted.");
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
      description: `Deleted ${entry.project.name}${
        entry.task ? ` / ${entry.task.name}` : ""
      } time entry.`,
      performedBy: deletedBy,
      userId: deletedBy,
    },
  });

  return deletedEntry;
}
