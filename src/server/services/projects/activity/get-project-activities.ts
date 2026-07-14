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
    activities: activities.map((activity) => ({
      id: activity.id,
      type: activity.type,
      // action: activity.action,
      title: activity.title,
      description: activity.description,

      projectId: activity.project.id,
      projectName: activity.project.name,

      userId: activity.user?.id ?? "",

      userName: activity.user
        ? `${activity.user.firstName} ${activity.user.lastName}`.trim()
        : "Unknown User",

      userAvatarUrl: activity.user?.avatarUrl ?? null,

      createdAt: activity.createdAt,
    })),

    total: activities.length,
  };
}
