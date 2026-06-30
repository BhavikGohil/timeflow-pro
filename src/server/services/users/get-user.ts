import { prisma } from "@/lib/prisma";

export async function getUser(
  id: string,
) {
  const user =
    await prisma.user.findUnique({
      where: {
        id,
      },

      include: {
        department: true,
      },
    });

  if (!user) {
    throw new Error(
      "User not found",
    );
  }

  return user;
}