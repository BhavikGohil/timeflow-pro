import { prisma } from "@/lib/prisma";

export async function recordLogout(userId: string) {
  const session = await prisma.userLoginHistory.findFirst({
    where: {
      userId,
      logoutAt: null,
    },
    orderBy: {
      loginAt: "desc",
    },
  });

  if (!session) {
    return;
  }

  await prisma.userLoginHistory.update({
    where: {
      id: session.id,
    },
    data: {
      logoutAt: new Date(),
    },
  });
}
