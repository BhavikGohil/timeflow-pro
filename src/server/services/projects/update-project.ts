import { prisma } from "@/lib/prisma";

import type { UpdateProjectInput } from "@/features/projects/schemas/project.schema";
import { ProjectActivityType } from "@prisma/client";
import { createProjectActivity } from "../project-activities/create-project-activity";

interface UpdateProjectOptions {
  id: string;
  data: UpdateProjectInput;
  userId: string;
}

export async function updateProject({
  id,
  data,
  userId,
}: UpdateProjectOptions) {
  const existingProject = await prisma.project.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });

  if (!existingProject) {
    throw new Error("Project not found.");
  }

  if (data.projectCode && data.projectCode !== existingProject.projectCode) {
    const duplicateCode = await prisma.project.findFirst({
      where: {
        deletedAt: null,
        id: {
          not: id,
        },
        projectCode: {
          equals: data.projectCode,
          mode: "insensitive",
        },
      },
    });

    if (duplicateCode) {
      throw new Error("Project code already exists.");
    }
  }

  if (data.name && data.name !== existingProject.name) {
    const duplicateName = await prisma.project.findFirst({
      where: {
        deletedAt: null,
        id: {
          not: id,
        },
        name: {
          equals: data.name,
          mode: "insensitive",
        },
      },
    });

    if (duplicateName) {
      throw new Error("Project name already exists.");
    }
  }

  if (data.clientId) {
    const client = await prisma.client.findFirst({
      where: {
        id: data.clientId,
        deletedAt: null,
      },
    });

    if (!client) {
      throw new Error("Client not found.");
    }
  }

  return prisma.$transaction(async (tx) => {
    const project = await tx.project.update({
      where: {
        id,
      },

      data: {
        projectCode: data.projectCode?.trim() ?? existingProject.projectCode,

        name: data.name?.trim() ?? existingProject.name,

        description:
          data.description === undefined
            ? existingProject.description
            : data.description?.trim() || null,

        clientId:
          data.clientId === undefined
            ? existingProject.clientId
            : data.clientId || null,

        estimatedHours:
          data.estimatedHours === undefined
            ? existingProject.estimatedHours
            : data.estimatedHours,

        budget:
          data.budget === undefined ? existingProject.budget : data.budget,

        isBillable: data.isBillable ?? existingProject.isBillable,

        status: data.status ?? existingProject.status,

        updatedBy: userId,
      },

      include: {
        client: {
          select: {
            id: true,
            name: true,
          },
        },

        _count: {
          select: {
            tasks: true,
            members: true,
          },
        },
      },
    });

    await createProjectActivity(
      {
        projectId: project.id,
        userId,
        type: ProjectActivityType.PROJECT_UPDATED,
        entityType: "PROJECT",
        entityId: project.id,
        title: "Project updated",
        description: `Updated project "${project.name}"`,
      },
      tx,
    );

    return project;
  });
}
