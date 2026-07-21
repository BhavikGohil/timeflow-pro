import { ProjectActivityType, TaskActivityType } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import { createProjectActivity } from "@/server/services/projects/activities/create-project-activity";
import { createTaskActivity } from "@/server/services/task-activities/create-task-activity";

interface Props {
  commentId: string;
  userId: string;
}

export async function deleteTaskComment({ commentId, userId }: Props) {
  return prisma.$transaction(async (tx) => {
    const comment = await tx.taskComment.findUnique({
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

    if (!comment) {
      throw new Error("Comment not found.");
    }

    await tx.taskComment.update({
      where: {
        id: commentId,
      },
      data: {
        deletedAt: new Date(),
      },
    });

    await createTaskActivity(
      {
        taskId: comment.task.id,
        userId,
        type: TaskActivityType.COMMENT_DELETED,
      },
      tx,
    );

    await createProjectActivity(
      {
        projectId: comment.task.projectId,
        userId,
        type: ProjectActivityType.TASK_UPDATED,
        entityType: "TASK_COMMENT",
        entityId: comment.id,
        title: "Comment deleted",
        description: `Deleted comment from "${comment.task.name}"`,
        metadata: {
          taskId: comment.task.id,
        },
      },
      tx,
    );

    return true;
  });
}
