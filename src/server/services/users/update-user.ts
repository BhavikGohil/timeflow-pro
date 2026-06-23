import { prisma } from "@/lib/prisma";

import { UserFormValues } from "@/features/users/schemas/user.schema";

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
    throw new Error("Employee code or email already exists");
  }
  return prisma.user.update({
    where: {
      id,
    },

    data: {
      ...data,

      updatedBy: currentUserId,
    },
  });
}
