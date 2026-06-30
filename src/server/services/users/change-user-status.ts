import { UserStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface ChangeUserStatusParams {
  userId: string;
  status: UserStatus;
  performedBy: string;
}

export async function changeUserStatus({
  userId,
  status,
  performedBy,
}: ChangeUserStatusParams) {
  const user = await prisma.user.findFirst({
    where: {
      id: userId,
      deletedAt: null,
    },
  });

  if (!user) {
    throw new Error("User not found.");
  }

  if (user.status === status) {
    return user;
  }

  const updatedUser = await prisma.$transaction(async (tx) => {
    const updated = await tx.user.update({
      where: {
        id: userId,
      },
      data: {
        status,
      },
      include: {
        department: true,
      },
    });

    await tx.activity_logs.create({
      data: {
        userId,
        entityType: "User",
        entityId: userId,
        action: "USER_STATUS_CHANGED",
        description: `User status changed from ${user.status} to ${status}`,
        performedBy,
      },
    });

    return updated;
  });

  return updatedUser;
}