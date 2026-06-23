import { prisma } from "@/lib/prisma";

export async function deleteUser(
  id: string,
) {
  return prisma.user.delete({
    where: {
      id,
    },
  });
}