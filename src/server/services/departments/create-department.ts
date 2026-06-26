import { prisma } from "@/lib/prisma";

import type { CreateDepartmentInput } from "@/features/departments/schemas/department.schema";

import { ActivityAction } from "@/features/activity/types/activity-action";

export async function createDepartment(
  data: CreateDepartmentInput,
  currentUserId: string,
) {
  const existingDepartment = await prisma.department.findFirst({
    where: {
      deletedAt: null,
      OR: [
        {
          name: data.name,
        },
        {
          code: data.code,
        },
      ],
    },
  });

  if (existingDepartment) {
    if (
      existingDepartment.name.toLowerCase() ===
      data.name.toLowerCase()
    ) {
      throw new Error("Department name already exists");
    }

    if (
      existingDepartment.code.toLowerCase() ===
      data.code.toLowerCase()
    ) {
      throw new Error("Department code already exists");
    }
  }

  return prisma.$transaction(async (tx) => {
    const department = await tx.department.create({
      data: {
        name: data.name.trim(),

        code: data.code.trim().toUpperCase(),

        description: data.description?.trim() || null,

        createdBy: currentUserId,

        updatedBy: currentUserId,
      },
    });

    await tx.activityLog.create({
      data: {
        userId: currentUserId,

        performedBy: currentUserId,

        entityType: "DEPARTMENT",

        entityId: department.id,

        action: ActivityAction.DEPARTMENT_CREATED,

        description: `Created department ${department.name}`,
      },
    });

    return department;
  });
}