import { ProjectActivityType } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import { createProjectActivity } from "@/server/services/projects/activities/create-project-activity";

interface Props {
  taskId: string;
  userId: string;
}

export async function deleteTask({
  taskId,
  userId,
}: Props) {
  return prisma.$transaction(async (tx) => {
    const task = await tx.task.findUnique({
      where: {
        id: taskId,
      },
      select: {
        id: true,
        name: true,
        projectId: true,
      },
    });

    if (!task) {
      throw new Error("Task not found.");
    }

    const deletedTask = await tx.task.update({
      where: {
        id: taskId,
      },
      data: {
        deletedAt: new Date(),
      },
    });

    await createProjectActivity(
      {
        projectId: task.projectId,
        userId,
        type: ProjectActivityType.TASK_DELETED,
        entityType: "TASK",
        entityId: task.id,
        title: `Task deleted`,
        description: `Deleted task "${task.name}"`,
        metadata: {
          taskId: task.id,
          taskName: task.name,
        },
      },
      tx,
    );

    return deletedTask;
  });
}