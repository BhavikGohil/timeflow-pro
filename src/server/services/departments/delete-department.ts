import { prisma } from "@/lib/prisma";

import { ActivityAction } from "@/features/activity/types/activity-action";

export async function deleteDepartment(
  id: string,
  currentUserId: string,
) {
  const department = await prisma.department.findFirst({
    where: {
      id,
      deletedAt: null,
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

  if (!department) {
    throw new Error("Department not found");
  }

  if (department._count.users > 0) {
    throw new Error(
      "Department cannot be deleted because it has active users.",
    );
  }

  return prisma.$transaction(async (tx) => {
    const deletedDepartment = await tx.department.update({
      where: {
        id,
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
        entityId: deletedDepartment.id,

        action: ActivityAction.DEPARTMENT_DELETED,

        description: `Deleted department ${deletedDepartment.name}`,
      },
    });

    return deletedDepartment;
  });
}