import { prisma } from "@/lib/prisma";

import type { TimelineOverviewResponse } from "@/features/projects/dashboard/types/timeline-overview.type";

export async function getTimelineOverview(): Promise<TimelineOverviewResponse> {
  const today = new Date();

  const projects = await prisma.project.findMany({
    where: {
      deletedAt: null,
    },

    include: {
      tasks: {
        select: {
          progress: true,

          startDate: true,

          dueDate: true,
        },
      },
    },

    orderBy: {
      updatedAt: "desc",
    },

    take: 10,
  });

  return {
    timelines: projects.map((project) => {
      const startDates = project.tasks
        .map((task) => task.startDate)
        .filter((date): date is Date => date !== null);

      const dueDates = project.tasks
        .map((task) => task.dueDate)
        .filter((date): date is Date => date !== null);

      const progress =
        project.tasks.length === 0
          ? 0
          : Math.round(
              project.tasks.reduce((sum, task) => sum + task.progress, 0) /
                project.tasks.length,
            );

      const startDate =
        startDates.length > 0
          ? new Date(Math.min(...startDates.map((date) => date.getTime())))
          : null;

      const dueDate =
        dueDates.length > 0
          ? new Date(Math.max(...dueDates.map((date) => date.getTime())))
          : null;

      return {
        id: project.id,

        projectCode: project.projectCode,

        projectName: project.name,

        status: project.status,

        startDate,

        dueDate,

        progress,

        daysRemaining: dueDate
          ? Math.ceil(
              (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
            )
          : null,
      };
    }),
  };
}
