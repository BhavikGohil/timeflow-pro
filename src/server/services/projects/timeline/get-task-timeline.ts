import { prisma } from "@/lib/prisma";

import type { TaskTimelineItem } from "@/features/projects/timeline/types/task-timeline.type";

export async function getTaskTimeline(): Promise<TaskTimelineItem[]> {
  const tasks = await prisma.task.findMany({
    where: {
      deletedAt: null,
    },
    include: {
      project: {
        select: {
          id: true,
          name: true,
        },
      },
      assignedTo: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    },
    orderBy: {
      startDate: "asc",
    },
  });

  return tasks.map((task) => ({
    id: task.id,
    projectId: task.projectId,
    projectName: task.project.name,
    name: task.name,
    description: task.description,
    status: task.status,
    priority: task.priority,
    startDate: task.startDate?.toISOString() ?? null,
    dueDate: task.dueDate?.toISOString() ?? null,
    completedAt: task.completedAt?.toISOString() ?? null,
    progress: task.progress,
    assignedToId: task.assignedToId,
    assignedToName: task.assignedTo
      ? `${task.assignedTo.firstName} ${task.assignedTo.lastName}`
      : null,
    isMilestone: task.isMilestone,
  }));
}
