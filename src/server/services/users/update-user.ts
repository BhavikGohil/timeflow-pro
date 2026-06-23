import { prisma } from "@/lib/prisma";

import { UserFormValues } from "@/features/users/schemas/user.schema";

export async function updateUser(
  id: string,
  data: UserFormValues,
  currentUserId: string,
) {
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