import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";

import type { UserFormValues } from "@/features/users/schemas/user.schema";

import { ActivityAction } from "@/features/activity/types/activity-action";

const TEMP_PASSWORD = "Temp@123";

export async function createUser(data: UserFormValues, currentUserId: string) {
  const existingUser = await prisma.user.findFirst({
    where: {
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

  if (existingUser) {
    if (existingUser.employeeCode === data.employeeCode) {
      throw new Error("Employee code already exists");
    }

    if (existingUser.email === data.email) {
      throw new Error("Email already exists");
    }
  }

  const passwordHash = await bcrypt.hash(TEMP_PASSWORD, 12);

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        employeeCode: data.employeeCode,

        firstName: data.firstName,

        lastName: data.lastName,

        email: data.email,

        designation: data.designation,

        role: data.role,

        status: data.status,

        passwordHash,

        department: data.departmentId
          ? {
              connect: {
                id: data.departmentId,
              },
            }
          : undefined,

        createdBy: currentUserId,

        updatedBy: currentUserId,
      },
    });
    console.log({
      entityType: "USER",
      entityId: user.id,
      action: ActivityAction.USER_CREATED,
      description: `Created user ${user.firstName} ${user.lastName}`,
      userId: currentUserId,
    });
    await tx.activityLog.create({
      data: {
        userId: currentUserId,
        entityType: "USER",
        entityId: user.id,
        action: ActivityAction.USER_CREATED,
        description: `Created user ${user.firstName} ${user.lastName}`,
      },
    });

    return user;
  });
}
