import { ProjectActivityType } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import { createProjectActivity } from "@/server/services/projects/activities/create-project-activity";

interface Props {
  taskId: string;
  userId: string;
  comment: string;
}

export async function createTaskComment({ taskId, userId, comment }: Props) {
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

    const taskComment = await tx.taskComment.create({
      data: {
        taskId,
        userId,
        comment,
      },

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
    });

    await createProjectActivity(
      {
        projectId: task.projectId,
        userId,
        type: ProjectActivityType.COMMENT_ADDED,
        entityType: "TASK_COMMENT",
        entityId: taskComment.id,
        title: `Comment added to "${task.name}"`,
        description:
          comment.length > 100 ? `${comment.substring(0, 100)}...` : comment,
        metadata: {
          taskId: task.id,
          taskName: task.name,
        },
      },
      tx,
    );

    return taskComment;
  });
}
