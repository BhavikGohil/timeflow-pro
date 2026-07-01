import { prisma } from "@/lib/prisma";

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

    await tx.activity_logs.create({
      data: {
        entityType: "PROJECT",
        entityId: id,
        action: "PROJECT_ARCHIVED",
        description: `Project "${project.name}" archived.`,
        performedBy: userId,
      },
    });

    return archivedProject;
  });
}
