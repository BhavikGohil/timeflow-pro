import { prisma } from "@/lib/prisma";

interface Props {
  projectId: string;
}

export async function getProjectDocuments({ projectId }: Props) {
  return prisma.projectDocument.findMany({
    where: {
      projectId,
      deletedAt: null,
    },
    include: {
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          avatarUrl: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}
