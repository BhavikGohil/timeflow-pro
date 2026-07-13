import { prisma } from "@/lib/prisma";

export async function getProjectActivities() {
  const activities = await prisma.projectActivity.findMany({
    orderBy: {
      createdAt: "desc",
    },

    include: {
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          avatarUrl: true,
        },
      },

      project: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  return {
    activities,

    total: activities.length,
  };
}
