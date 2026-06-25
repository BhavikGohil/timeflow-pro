import { prisma } from "@/lib/prisma";

export async function bulkDeleteUsers(
  ids: string[],
) {
  return prisma.user.updateMany({
    where: {
      id: {
        in: ids,
      },
      deletedAt: null,
    },

    data: {
      deletedAt: new Date(),
    },
  });
}