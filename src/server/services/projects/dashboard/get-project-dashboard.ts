import { ProjectStatus, TaskStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { ProjectDashboardSummary } from "@/features/projects/dashboard/schemas/dashboard.schema";

export async function getProjectDashboard(): Promise<ProjectDashboardSummary> {
  const [
    totalProjects,
    activeProjects,
    completedProjects,
    onHoldProjects,
    archivedProjects,

    totalClients,
    totalMembers,

    totalTasks,
    completedTasks,

    overdueTasks,

    budgetAggregate,

    projects,
  ] = await Promise.all([
    prisma.project.count({
      where: {
        deletedAt: null,
      },
    }),

    prisma.project.count({
      where: {
        deletedAt: null,
        status: ProjectStatus.ACTIVE,
      },
    }),

    prisma.project.count({
      where: {
        deletedAt: null,
        status: ProjectStatus.COMPLETED,
      },
    }),

    prisma.project.count({
      where: {
        deletedAt: null,
        status: ProjectStatus.ON_HOLD,
      },
    }),

    prisma.project.count({
      where: {
        deletedAt: null,
        status: ProjectStatus.ARCHIVED,
      },
    }),

    prisma.client.count({
      where: {
        deletedAt: null,
      },
    }),

    prisma.projectMember.count(),

    prisma.task.count({
      where: {
        deletedAt: null,
      },
    }),

    prisma.task.count({
      where: {
        deletedAt: null,
        status: TaskStatus.COMPLETED,
      },
    }),

    prisma.task.count({
      where: {
        deletedAt: null,
        dueDate: {
          lt: new Date(),
        },
        status: {
          notIn: [TaskStatus.COMPLETED, TaskStatus.CANCELLED],
        },
      },
    }),

    prisma.project.aggregate({
      where: {
        deletedAt: null,
      },
      _sum: {
        budget: true,
      },
    }),

    prisma.project.findMany({
      where: {
        deletedAt: null,
      },
      select: {
        tasks: {
          where: {
            deletedAt: null,
          },
          select: {
            progress: true,
          },
        },
      },
    }),
  ]);

  let totalProgress = 0;

  let progressTaskCount = 0;

  for (const project of projects) {
    for (const task of project.tasks) {
      totalProgress += task.progress;

      progressTaskCount++;
    }
  }

  const averageProgress =
    progressTaskCount === 0 ? 0 : Math.round(totalProgress / progressTaskCount);

  return {
    totalProjects,

    activeProjects,

    completedProjects,

    onHoldProjects,

    archivedProjects,

    totalClients,

    totalMembers,

    totalTasks,

    completedTasks,

    overdueTasks,

    totalBudget: Number(budgetAggregate._sum.budget ?? 0),

    averageProgress,
  };
}
