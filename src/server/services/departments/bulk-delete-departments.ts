import { prisma } from "@/lib/prisma";

import { ActivityAction } from "@/features/activity/types/activity-action";

export async function bulkDeleteDepartments(
  ids: string[],
  currentUserId: string,
) {
  const departments = await prisma.department.findMany({
    where: {
      id: {
        in: ids,
      },
    },

    include: {
      _count: {
        select: {
          users: {
            where: {
              deletedAt: null,
            },
          },
        },
      },
    },
  });

  const deletable = departments.filter(
    (department) =>
      department.deletedAt === null &&
      department._count.users === 0,
  );

  const skipped = departments
    .filter(
      (department) =>
        department.deletedAt !== null ||
        department._count.users > 0,
    )
    .map((department) => ({
      id: department.id,
      name: department.name,
      reason:
        department.deletedAt
          ? "Already deleted"
          : "Department has active users",
    }));

  await prisma.$transaction(async (tx) => {
    for (const department of deletable) {
      await tx.department.update({
        where: {
          id: department.id,
        },

        data: {
          deletedAt: new Date(),
          updatedBy: currentUserId,
        },
      });

      await tx.activityLog.create({
        data: {
          userId: currentUserId,
          performedBy: currentUserId,

          entityType: "DEPARTMENT",
          entityId: department.id,

          action: ActivityAction.DEPARTMENT_DELETED,

          description: `Deleted department ${department.name}`,
        },
      });
    }
  });

  return {
    deleted: deletable.length,

    skipped,

    totalRequested: ids.length,
  };
}