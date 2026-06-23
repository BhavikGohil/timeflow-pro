import { prisma } from "@/lib/prisma";

export async function getUser(
  id: string,
) {
  return prisma.user.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });
}