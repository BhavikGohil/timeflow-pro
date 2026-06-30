import { prisma } from "@/lib/prisma";

export async function getUserProjects(userId: string) {
  return prisma.projectMember.findMany({
    where: {
      userId,
    },
    include: {
      project: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}