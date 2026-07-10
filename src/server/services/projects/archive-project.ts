import { prisma } from "@/lib/prisma";
import { createProjectActivity } from "../project-activities/create-project-activity";
import { ProjectActivityType } from "@prisma/client";

interface ArchiveProjectOptions {
  id: string;
  userId: string;
}

export async function archiveProject({ id, userId }: ArchiveProjectOptions) {
  const project = await prisma.project.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });

  if (!project) {
    throw new Error("Project not found.");
  }

  return prisma.$transaction(async (tx) => {
    const archivedProject = await tx.project.update({
      where: {
        id,
      },

      data: {
        deletedAt: new Date(),
        status: "ARCHIVED",
        updatedBy: userId,
      },
    });

    await createProjectActivity(
      {
        projectId: project.id,
        userId,
        type: ProjectActivityType.PROJECT_ARCHIVED,
        entityType: "PROJECT",
        entityId: project.id,
        title: "Project archived",
        description: `Archived project "${project.name}"`,
      },
      tx
    );

    return archivedProject;
  });
}

     