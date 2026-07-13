import { TaskStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import type { TaskStatusChartResponse } from "@/features/projects/dashboard/types/task-status-chart.type";

export async function getTaskStatusChart(): Promise<TaskStatusChartResponse> {
  const now = new Date();

  const tasks = await prisma.task.findMany({
    where: {
      deletedAt: null,
    },

    select: {
      status: true,

      dueDate: true,
    },
  });

  const chart = Object.values(TaskStatus).map((status) => ({
    status,

    count: tasks.filter((task) => task.status === status).length,
  }));

  return {
    summary: {
      totalTasks: tasks.length,

      completedTasks:
        chart.find((item) => item.status === TaskStatus.COMPLETED)?.count ?? 0,

      overdueTasks: tasks.filter(
        (task) =>
          task.dueDate &&
          task.dueDate < now &&
          task.status !== TaskStatus.COMPLETED,
      ).length,

      chart,
    },
  };
}
