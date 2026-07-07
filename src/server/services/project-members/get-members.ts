import { prisma } from "@/lib/prisma";

interface Props {
  projectId: string;
}

export async function getMembers({ projectId }: Props) {
  return prisma.projectMember.findMany({
    where: {
      projectId,
    },

    include: {
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          designation: true,
          avatarUrl: true,
        },
      },
    },

    orderBy: {
      createdAt: "asc",
    },
  });
}
