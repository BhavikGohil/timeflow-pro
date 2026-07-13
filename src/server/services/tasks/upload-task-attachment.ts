import { ProjectActivityType } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import { createProjectActivity } from "@/server/services/projects/activities/create-project-activity";

interface Props {
  checklistId: string;
  userId: string;
  title?: string;
  completed?: boolean;
}

export async function updateTaskChecklist({
  checklistId,
  userId,
  title,
  completed,
}: Props) {
  return prisma.$transaction(async (tx) => {
    const checklist = await tx.taskChecklist.findUnique({
      where: {
        id: checklistId,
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

    if (!checklist) {
      throw new Error("Checklist item not found.");
    }

    const updatedChecklist = await tx.taskChecklist.update({
      where: {
        id: checklistId,
      },
      data: {
        ...(title !== undefined && {
          title,
        }),

        ...(completed !== undefined && {
          completed,
          completedAt: completed ? new Date() : null,
        }),
      },
    });

    if (completed !== undefined && completed !== checklist.completed) {
      await createProjectActivity(
        {
          projectId: checklist.task.projectId,
          userId,
          type: ProjectActivityType.TASK_UPDATED,
          entityType: "CHECKLIST",
          entityId: checklist.id,
          title: completed ? "Checklist completed" : "Checklist reopened",
          description: `"${checklist.title}" in task "${checklist.task.name}"`,
          metadata: {
            taskId: checklist.task.id,
            checklistId: checklist.id,
          },
        },
        tx,
      );
    }

    return updatedChecklist;
  });
}
