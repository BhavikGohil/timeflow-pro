import { prisma } from "@/lib/prisma";

interface Params {
  userId: string;
}

export async function getUserLoginHistory({
  userId,
}: Params) {
  return prisma.userLoginHistory.findMany({
    where: {
      userId,
    },
    orderBy: {
      loginAt: "desc",
    },
    take: 50,
  });
}