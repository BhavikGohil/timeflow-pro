import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { ActivityAction } from "@/features/activity/types/activity-action";

interface ResetUserPasswordParams {
  userId: string;
  password: string;
  forcePasswordChange: boolean;
  updatedBy?: string;
}

export async function resetUserPassword({
  userId,
  password,
  updatedBy,
}: ResetUserPasswordParams) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!user) {
    throw new Error("User not found.");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const updatedUser = await prisma.user.update({
    where: {
      id: userId,
    },

    data: {
      passwordHash,

      // add this field in schema later
      // forcePasswordChange,
      updatedBy,
    },

    select: {
      id: true,
      email: true,
    },
  });

  await prisma.activityLog.create({
    data: {
      userId: updatedBy,

      performedBy: updatedBy ?? "SYSTEM",

      action: ActivityAction.PASSWORD_RESET,

      entityType: "USER",

      entityId: userId,

      description: "User password reset by admin.",
    },
  });

  return updatedUser;
}
