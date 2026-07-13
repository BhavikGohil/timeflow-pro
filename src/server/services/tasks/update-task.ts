import { prisma } from "@/lib/prisma";
import type { TaskFormData } from "@/features/tasks/schemas/task-schema";
import { createTaskActivity } from "@/server/services/task-activities/create-task-activity";
import { ProjectActivityType, TaskActivityType } from "@prisma/client";
import { createProjectActivity } from "../projects/activities/create-project-activity";

interface Props {
  taskId: string;
  userId: string;
  data: Partial<TaskFormData>;
}

export async function updateTask({ taskId, userId, data }: Props) {
  return prisma.$transaction(async (tx) => {
    const existingTask = await tx.task.findUnique({
      where: {
        id: taskId,
      },
    });

    if (!existingTask) {
      throw new Error("Task not found.");
    }

    const updateData = {
      ...(data.name !== undefined && {
        name: data.name,
      }),

      ...(data.description !== undefined && {
        description: data.description,
      }),

      ...(data.status !== undefined && {
        status: data.status,
        completedAt: data.status === "COMPLETED" ? new Date() : null,
      }),

      ...(data.priority !== undefined && {
        priority: data.priority,
      }),

      ...(data.progress !== undefined && {
        progress: data.progress,
      }),

      ...(data.estimatedHours !== undefined && {
        estimatedHours: data.estimatedHours,
      }),

      ...(data.actualHours !== undefined && {
        actualHours: data.actualHours,
      }),

      ...(data.startDate !== undefined && {
        startDate: data.startDate ? new Date(data.startDate) : null,
      }),

      ...(data.dueDate !== undefined && {
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
      }),

      ...(data.assignedToId !== undefined && {
        assignedToId: data.assignedToId,
      }),
    };

    const task = await tx.task.update({
      where: {
        id: taskId,
      },
      data: updateData,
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
    await createProjectActivity(
      {
        projectId: task.projectId,
        userId,
        type: ProjectActivityType.TASK_UPDATED,

        entityType: "TASK",
        entityId: task.id,

        title: "Task updated",

        description: `${task.name} was updated.`,
      },
      tx,
    );
    if (data.status !== undefined && existingTask.status !== data.status) {
      await createTaskActivity(
        {
          taskId,
          userId,
          type: TaskActivityType.STATUS_CHANGED,
          oldValue: existingTask.status,
          newValue: data.status,
        },
        tx,
      );
    }

    if (data.status === "COMPLETED") {
      await createProjectActivity(
        {
          projectId: task.projectId,
          userId,
          type: ProjectActivityType.TASK_COMPLETED,

          entityType: "TASK",
          entityId: task.id,

          title: "Task completed",

          description: `${task.name} was marked as completed.`,
        },
        tx,
      );
    }

    if (
      data.priority !== undefined &&
      existingTask.priority !== data.priority
    ) {
      await createTaskActivity(
        {
          taskId,
          userId,
          type: TaskActivityType.PRIORITY_CHANGED,
          oldValue: existingTask.priority,
          newValue: data.priority,
        },
        tx,
      );
    }

    if (data.name !== undefined && existingTask.name !== data.name) {
      await createTaskActivity(
        {
          taskId,
          userId,
          type: TaskActivityType.TITLE_CHANGED,
          oldValue: existingTask.name,
          newValue: data.name,
        },
        tx,
      );
    }

    if (
      data.description !== undefined &&
      existingTask.description !== data.description
    ) {
      await createTaskActivity(
        {
          taskId,
          userId,
          type: TaskActivityType.DESCRIPTION_CHANGED,
        },
        tx,
      );
    }

    return task;
  });
}
