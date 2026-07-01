import { ProjectStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface RestoreProjectOptions {
  id: string;
  userId: string;
}

export async function restoreProject({ id, userId }: RestoreProjectOptions) {
  const project = await prisma.project.findFirst({
    where: {
      id,
      deletedAt: {
        not: null,
      },
    },
  });

  if (!project) {
    throw new Error("Archived project not found.");
  }

  return prisma.$transaction(async (tx) => {
    const restoredProject = await tx.project.update({
      where: {
        id,
      },

      data: {
        deletedAt: null,
        status: ProjectStatus.ACTIVE,
        updatedBy: userId,
      },
    });

    await tx.activity_logs.create({
      data: {
        entityType: "PROJECT",
        entityId: id,
        action: "PROJECT_RESTORED",
        description: `Project "${project.name}" restored.`,
        performedBy: userId,
      },
    });

    return restoredProject;
  });
}
