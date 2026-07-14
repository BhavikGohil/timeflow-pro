import { TaskStatus } from "@prisma/client";

import type {
  ProjectTimelineResponse,
  TimelineEvent,
  TimelineEventStatus,
} from "@/features/projects/timeline/types/timeline.type";
import { prisma } from "@/lib/prisma";

function mapTaskStatus(status: TaskStatus): TimelineEventStatus {
  switch (status) {
    case TaskStatus.TODO:
      return "NOT_STARTED";

    case TaskStatus.IN_PROGRESS:
      return "IN_PROGRESS";

    case TaskStatus.COMPLETED:
      return "COMPLETED";

    case TaskStatus.CANCELLED:
      return "CANCELLED";

    default:
      return "ON_HOLD";
  }
}

export async function getProjectTimeline(): Promise<ProjectTimelineResponse> {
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
    },

    orderBy: [
      {
        startDate: "asc",
      },
      {
        dueDate: "asc",
      },
      {
        createdAt: "desc",
      },
    ],
  });

  const events: TimelineEvent[] = tasks.map(
    (task): TimelineEvent => ({
      id: task.id,

      title: task.name,

      description: task.description,

      type: task.isMilestone ? "MILESTONE" : "TASK",

      status: mapTaskStatus(task.status),

      startDate: (task.startDate ?? task.createdAt).toISOString(),

      endDate: task.completedAt?.toISOString() ?? null,

      dueDate: task.dueDate?.toISOString() ?? null,

      projectId: task.project.id,

      projectName: task.project.name,

      progress: task.progress,

      isMilestone: task.isMilestone,
    }),
  );

  return {
    events,

    summary: {
      totalEvents: events.length,

      projectCount: new Set(events.map((event) => event.projectId)).size,

      milestoneCount: events.filter((event) => event.isMilestone).length,

      taskCount: events.filter((event) => !event.isMilestone).length,
    },
  };
}
