import { prisma } from "@/lib/prisma";

import type { UpdateDepartmentInput } from "@/features/departments/schemas/department.schema";

import { ActivityAction } from "@/features/activity/types/activity-action";

export async function updateDepartment(
  id: string,
  data: UpdateDepartmentInput,
  currentUserId: string,
) {
  const department = await prisma.department.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });

  if (!department) {
    throw new Error("Department not found");
  }

  if (data.name) {
    const existingName = await prisma.department.findFirst({
      where: {
        deletedAt: null,
        id: {
          not: id,
        },
        name: data.name.trim(),
      },
    });

    if (existingName) {
      throw new Error("Department name already exists");
    }
  }

  if (data.code) {
    const existingCode = await prisma.department.findFirst({
      where: {
        deletedAt: null,
        id: {
          not: id,
        },
        code: data.code.trim().toUpperCase(),
      },
    });

    if (existingCode) {
      throw new Error("Department code already exists");
    }
  }

  return prisma.$transaction(async (tx) => {
    const updatedDepartment = await tx.department.update({
      where: {
        id,
      },

      data: {
        ...(data.name && {
          name: data.name.trim(),
        }),

        ...(data.code && {
          code: data.code.trim().toUpperCase(),
        }),

        ...(data.description !== undefined && {
          description: data.description?.trim() || null,
        }),

        updatedBy: currentUserId,
      },
    });

    await tx.activityLog.create({
      data: {
        userId: currentUserId,
        performedBy: currentUserId,

        entityType: "DEPARTMENT",
        entityId: updatedDepartment.id,

        action: ActivityAction.DEPARTMENT_UPDATED,

        description: `Updated department ${updatedDepartment.name}`,
      },
    });

    return updatedDepartment;
  });
}