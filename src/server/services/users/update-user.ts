import { prisma } from "@/lib/prisma";

import { UserFormValues } from "@/features/users/schemas/user.schema";
import { ActivityAction } from "@/features/activity/types/activity-action";

export async function updateUser(
  id: string,
  data: UserFormValues,
  currentUserId: string,
) {
  const duplicateUser = await prisma.user.findFirst({
    where: {
      id: {
        not: id,
      },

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
    if (duplicateUser.employeeCode === data.employeeCode) {
      throw new Error("Employee code already exists");
    }

    if (duplicateUser.email === data.email) {
      throw new Error("Email already exists");
    }
  }

  console.log("currentUserId:", currentUserId);

  const currentUser = await prisma.user.findUnique({
    where: {
      id: currentUserId,
    },
  });

  console.log("Current user exists:", currentUser);
  return prisma.$transaction(async (tx) => {
    const existingUser = await tx.user.findUnique({
      where: { id },
    });

    if (!existingUser) {
      throw new Error("User not found");
    }

    const updatedUser = await tx.user.update({
      where: { id },
      data: {
        ...data,
        updatedBy: currentUserId,
      },
    });

    await tx.activityLog.create({
      data: {
        userId: currentUserId,
        performedBy: currentUserId,
        action: ActivityAction.USER_UPDATED,

        entityType: "USER",

        entityId: updatedUser.id,

        description: `Updated user ${updatedUser.firstName} ${updatedUser.lastName}`,
      },
    });

    if (existingUser.role !== data.role) {
      await tx.activityLog.create({
        data: {
          userId: currentUserId,
          performedBy: currentUserId,
          action: ActivityAction.ROLE_CHANGED,

          entityType: "USER",

          entityId: updatedUser.id,

          description: `Role changed from ${existingUser.role} to ${data.role}`,
        },
      });
    }

    if (existingUser.status !== data.status) {
      await tx.activityLog.create({
        data: {
          userId: currentUserId,
          performedBy: currentUserId,
          action: ActivityAction.ROLE_CHANGED, // <-- intentionally ROLE_CHANGED
          entityType: "USER",
          entityId: updatedUser.id,
          description: "TEST",
        },
      });
    }

    return updatedUser;
  });
}
