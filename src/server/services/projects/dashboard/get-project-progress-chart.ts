import { prisma } from "@/lib/prisma";

import type {
  ProjectProgressChartItem,
  ProjectProgressChartResponse,
} from "@/features/projects/dashboard/types/progress-chart.type";

export async function getProjectProgressChart(): Promise<ProjectProgressChartResponse> {
  const today = new Date();

  const startDate = new Date(today.getFullYear(), today.getMonth() - 11, 1);

  const projects = await prisma.project.findMany({
    where: {
      deletedAt: null,
      createdAt: {
        gte: startDate,
      },
    },
    select: {
      createdAt: true,
      status: true,
      updatedAt: true,
    },
  });

  const chartMap = new Map<string, ProjectProgressChartItem>();

  for (let i = 11; i >= 0; i--) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1);

    const month = date.toLocaleString("default", {
      month: "short",
    });

    chartMap.set(month, {
      month,
      createdProjects: 0,
      completedProjects: 0,
    });
  }

  for (const project of projects) {
    const createdMonth = project.createdAt.toLocaleString("default", {
      month: "short",
    });

    chartMap.get(createdMonth)!.createdProjects++;

    if (project.status === "COMPLETED") {
      const completedMonth = project.updatedAt.toLocaleString("default", {
        month: "short",
      });

      if (chartMap.has(completedMonth)) {
        chartMap.get(completedMonth)!.completedProjects++;
      }
    }
  }

  return {
    chart: Array.from(chartMap.values()),
  };
}
