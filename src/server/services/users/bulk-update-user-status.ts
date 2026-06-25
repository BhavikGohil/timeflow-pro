import { UserStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export async function bulkUpdateUserStatus(
  ids: string[],
  status: UserStatus,
) {
  return prisma.user.updateMany({
    where: {
      id: {
        in: ids,
      },

      deletedAt: null,
    },

    data: {
      status,
    },
  });
}