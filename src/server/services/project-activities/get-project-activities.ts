import { prisma } from "@/lib/prisma";

interface Props {
  projectId: string;
}

export async function getProjectActivities({ projectId }: Props) {
  const [projectActivities, taskActivities] = await Promise.all([
    prisma.projectActivity.findMany({
      where: {
        projectId,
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
      },
      orderBy: {
        createdAt: "desc",
      },
    }),

    prisma.taskActivity.findMany({
      where: {
        task: {
          projectId,
        },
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
        task: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    }),
  ]);

  const projectFeed = projectActivities.map((activity) => ({
    id: activity.id,

    source: "PROJECT",

    type: activity.type,

    title: activity.title,

    description: activity.description,

    metadata: activity.metadata,

    createdAt: activity.createdAt,

    user: activity.user,
  }));

  const taskFeed = taskActivities.map((activity) => ({
    id: activity.id,

    source: "TASK",

    type: activity.type,

    title: activity.task.name,

    description:
      activity.field ?? activity.newValue ?? activity.type.replaceAll("_", " "),

    metadata: {
      taskId: activity.task.id,
    },

    createdAt: activity.createdAt,

    user: activity.user,
  }));

  return [...projectFeed, ...taskFeed].sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
  );
}
