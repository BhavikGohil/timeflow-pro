import { prisma } from "@/lib/prisma";
import { calculateProjectHealth } from "../utils/project-health";

export async function getProjectOverview(projectId: string) {
  const project = await prisma.project.findUnique({
    where: {
      id: projectId,
    },
    include: {
      tasks: {
        where: {
          deletedAt: null,
        },
        select: {
          id: true,
          name: true,
          status: true,
          priority: true,
          dueDate: true,
        },
      },

      members: {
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
      },

      activities: {
        take: 5,
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  if (!project) {
    return null;
  }

  const completed = project.tasks.filter(
    (task) => task.status === "COMPLETED",
  ).length;

  const progress =
    project.tasks.length === 0
      ? 0
      : Math.round((completed / project.tasks.length) * 100);

  return {
    id: project.id,

    name: project.name,

    status: project.status,

    progress: {
      completed,
      total: project.tasks.length,
      percentage: progress,
    },

    health: calculateProjectHealth(project),

    members: project.members.map((member) => ({
      id: member.user.id,
      name: `${member.user.firstName} ${member.user.lastName}`,
      avatar: member.user.avatarUrl,
    })),

    upcomingDeadlines: project.tasks
      .filter((task) => task.dueDate)
      .sort(
        (a, b) =>
          new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime(),
      )
      .slice(0, 5)
      .map((task) => ({
        id: task.id,
        title: task.name,
        dueDate: task.dueDate!.toISOString(),
        priority: task.priority,
      })),

    recentActivities: project.activities.map((activity) => ({
      id: activity.id,
      title: activity.title,
      type: activity.type,
      createdAt: activity.createdAt.toISOString(),
    })),

    openTasks: project.tasks.filter((task) => task.status !== "COMPLETED")
      .length,

    completedTasks: completed,
  };
}
