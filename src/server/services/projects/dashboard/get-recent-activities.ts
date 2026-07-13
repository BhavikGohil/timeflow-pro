import { prisma } from "@/lib/prisma";

import type { RecentActivityResponse } from "@/features/projects/dashboard/types/recent-activity.type";

export async function getRecentActivities(): Promise<RecentActivityResponse> {
  const [projectActivities, taskActivities] = await Promise.all([
    prisma.projectActivity.findMany({
      take: 5,

      orderBy: {
        createdAt: "desc",
      },

      include: {
        project: {
          select: {
            id: true,
            name: true,
          },
        },

        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
          },
        },
      },
    }),

    prisma.taskActivity.findMany({
      take: 10,

      orderBy: {
        createdAt: "desc",
      },

      include: {
        task: {
          include: {
            project: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },

        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
          },
        },
      },
    }),
  ]);

  const activities = [
    ...projectActivities.map((activity) => ({
      id: activity.id,

      type: "PROJECT" as const,

      activityType: activity.type,

      title: activity.title,

      projectId: activity.project.id,

      projectName: activity.project.name,

      userId: activity.user.id,

      userName: `${activity.user.firstName} ${activity.user.lastName}`,

      userAvatarUrl: activity.user.avatarUrl,

      createdAt: activity.createdAt,
    })),

    ...taskActivities.map((activity) => ({
      id: activity.id,

      type: "TASK" as const,

      activityType: activity.type,

      title: activity.type.replaceAll("_", " "),

      projectId: activity.task.project.id,

      projectName: activity.task.project.name,

      userId: activity.user.id,

      userName: `${activity.user.firstName} ${activity.user.lastName}`,

      userAvatarUrl: activity.user.avatarUrl,

      createdAt: activity.createdAt,
    })),
  ]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 15);

  return {
    activities,
  };
}
