import { prisma } from "@/lib/prisma";

import type { TaskFormData } from "@/features/tasks/schemas/task-schema";
import { createTaskActivity } from "../task-activities/create-task-activity";
import { ProjectActivityType, TaskActivityType } from "@prisma/client";
import { createProjectActivity } from "../projects/activities/create-project-activity";

interface Props {
  projectId: string;
  userId: string;
  data: TaskFormData;
}
export async function createTask({ projectId, userId, data }: Props) {
  
  const displayOrder = await prisma.task.count({
    where: {
      projectId,
      deletedAt: null,
    },
  });

  // return prisma.task.create({
  //   data: {
  //     projectId,

  //     name: data.name,

  //     description: data.description || null,

  //     status: data.status,

  //     priority: data.priority,

  //     progress: data.progress,

  //     estimatedHours: data.estimatedHours,

  //     actualHours: data.actualHours,

  //     startDate: data.startDate ? new Date(data.startDate) : null,

  //     dueDate: data.dueDate ? new Date(data.dueDate) : null,

  //     assignedToId: data.assignedToId,

  //     displayOrder: displayOrder + 1,
  //   },

  //   include: {
  //     assignedTo: {
  //       select: {
  //         id: true,
  //         firstName: true,
  //         lastName: true,
  //         avatarUrl: true,
  //       },
  //     },

  //     createdBy: {
  //       select: {
  //         id: true,
  //         firstName: true,
  //         lastName: true,
  //       },
  //     },
  //   },
  // });

  return prisma.$transaction(async (tx) => {
    const task = await tx.task.create({
      data: {
        projectId,

        name: data.name,

        description: data.description || null,

        status: data.status,

        priority: data.priority,

        progress: data.progress,

        estimatedHours: data.estimatedHours,

        actualHours: data.actualHours,

        startDate: data.startDate ? new Date(data.startDate) : null,

        dueDate: data.dueDate ? new Date(data.dueDate) : null,

        assignedToId: data.assignedToId,

        displayOrder: displayOrder + 1,
      },

      include: {
        assignedTo: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
          },
        },

        createdBy: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    await createTaskActivity(
      {
        taskId: task.id,
        userId,
        type: TaskActivityType.CREATED,
      },
      tx,
    );

    await createProjectActivity(
      {
        projectId,
        userId,
        type: ProjectActivityType.TASK_CREATED,
        entityType: "TASK",
        entityId: task.id,
        title: "Task created",
        description: `Created task "${task.name}"`,
        metadata: {
          taskId: task.id,
        },
      },
      tx,
    );

    return task;
  });
}
