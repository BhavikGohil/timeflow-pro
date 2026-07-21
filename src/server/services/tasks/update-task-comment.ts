import { ProjectActivityType, TaskActivityType } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import { createProjectActivity } from "@/server/services/projects/activities/create-project-activity";
import { createTaskActivity } from "@/server/services/task-activities/create-task-activity";

interface Props {
  commentId: string;
  userId: string;
  comment: string;
}

export async function updateTaskComment({ commentId, userId, comment }: Props) {
  return prisma.$transaction(async (tx) => {
    const existing = await tx.taskComment.findUnique({
      where: {
        id: commentId,
      },
      include: {
        task: {
          select: {
            id: true,
            name: true,
            projectId: true,
          },
        },
      },
    });

    if (!existing) {
      throw new Error("Comment not found.");
    }

    const updated = await tx.taskComment.update({
      where: {
        id: commentId,
      },
      data: {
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

    await createTaskActivity(
      {
        taskId: existing.task.id,
        userId,
        type: TaskActivityType.COMMENT_UPDATED,
      },
      tx,
    );

    await createProjectActivity(
      {
        projectId: existing.task.projectId,
        userId,
        type: ProjectActivityType.TASK_UPDATED,
        entityType: "TASK_COMMENT",
        entityId: updated.id,
        title: `Comment updated`,
        description:
          comment.length > 100 ? `${comment.substring(0, 100)}...` : comment,
      },
      tx,
    );

    return updated;
  });
}
