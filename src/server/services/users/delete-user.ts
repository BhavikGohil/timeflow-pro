import { prisma } from "@/lib/prisma";

import { ActivityAction } from "@/features/activity/types/activity-action";

export async function deleteUser(id: string, currentUserId: string) {
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: {
        id,
      },
    });

    if (!user) {
      throw new Error("User not found");
    }

    const deletedUser = await tx.user.update({
      where: {
        id,
      },

      data: {
        deletedAt: new Date(),

        updatedBy: currentUserId,

        employeeCode: `${user.employeeCode}_DELETED_${Date.now()}`,

        email: `${Date.now()}_${user.email}`,
      },
    });

    await tx.activityLog.create({
      data: {
        userId: currentUserId,

        action: ActivityAction.USER_DELETED,

        entityType: "USER",

        entityId: user.id,

        description: `Deleted user ${user.firstName} ${user.lastName}`,
      },
    });
    return deletedUser;
  });
}
