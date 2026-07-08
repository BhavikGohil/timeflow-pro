import { prisma } from "@/lib/prisma";

interface Props {
  projectId: string;
}

export async function getTasks({ projectId }: Props) {
  return prisma.task.findMany({
    where: {
      projectId,
      deletedAt: null,
    },

    include: {
      assignedTo: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          avatarUrl: true,
        },
      },

      createdBy: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    },

    orderBy: [
      {
        displayOrder: "asc",
      },
      {
        createdAt: "asc",
      },
    ],
  });
}
