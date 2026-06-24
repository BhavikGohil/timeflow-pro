import { prisma } from "@/lib/prisma";

import { UserFormValues } from "@/features/users/schemas/user.schema";
import { ActivityAction } from "@/features/activity/types/activity-action";

export async function updateUser(
  id: string,
  data: UserFormValues,
  currentUserId: string,
) {
  const existingUser = await prisma.user.findUnique({
    where: { id },
  });

  if (!existingUser) {
    throw new Error("User not found");
  }

  const duplicateUser = await prisma.user.findFirst({
    where: {
      id: {
        not: id,
      },

      deletedAt: null,

      OR: [
        {
          employeeCode: data.employeeCode,
        },
        {
          email: data.email,
        },
      ],
    },
  });

  if (duplicateUser) {
    if (
      duplicateUser.employeeCode ===
      data.employeeCode
    ) {
      throw new Error(
        "Employee code already exists",
      );
    }

    if (
      duplicateUser.email === data.email
    ) {
      throw new Error(
        "Email already exists",
      );
    }
  }

  return prisma.$transaction(async (tx) => {
    const updatedUser = await tx.user.update({
      where: {
        id,
      },

      data: {
        ...data,

        updatedBy: currentUserId,
      },
    });

    await tx.activityLog.create({
      data: {
        entityType: "USER",

        entityId: updatedUser.id,

        action: ActivityAction.USER_UPDATED,

        description: `Updated user ${updatedUser.firstName} ${updatedUser.lastName}`,

        performedBy: currentUserId,
      },
    });

    if (existingUser.role !== data.role) {
      await tx.activityLog.create({
        data: {
          entityType: "USER",

          entityId: updatedUser.id,

          action: ActivityAction.ROLE_CHANGED,

          description: `Role changed from ${existingUser.role} to ${data.role}`,

          performedBy: currentUserId,
        },
      });
    }

    if (existingUser.status !== data.status) {
      await tx.activityLog.create({
        data: {
          entityType: "USER",

          entityId: updatedUser.id,

          action: ActivityAction.STATUS_CHANGED,

          description: `Status changed from ${existingUser.status} to ${data.status}`,

          performedBy: currentUserId,
        },
      });
    }

    return updatedUser;
  });
}