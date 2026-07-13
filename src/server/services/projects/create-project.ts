import { prisma } from "@/lib/prisma";

import type { CreateProjectInput } from "@/features/projects/schemas/project.schema";

import { createProjectActivity } from "@/server/services/projects/activities/create-project-activity";

import { ProjectActivityType } from "@prisma/client";

interface CreateProjectOptions {
  data: CreateProjectInput;
  userId: string;
}

export async function createProject({ data, userId }: CreateProjectOptions) {
  const existingProjectCode = await prisma.project.findFirst({
    where: {
      deletedAt: null,
      projectCode: {
        equals: data.projectCode,
        mode: "insensitive",
      },
    },
  });

  if (existingProjectCode) {
    throw new Error("Project code already exists.");
  }

  const existingProjectName = await prisma.project.findFirst({
    where: {
      deletedAt: null,
      name: {
        equals: data.name,
        mode: "insensitive",
      },
    },
  });

  if (existingProjectName) {
    throw new Error("Project name already exists.");
  }

  if (data.clientId) {
    const client = await prisma.client.findFirst({
      where: {
        id: data.clientId,
        deletedAt: null,
      },
      select: {
        id: true,
      },
    });

    if (!client) {
      throw new Error("Client not found.");
    }
  }

  return prisma.$transaction(async (tx) => {
    const project = await tx.project.create({
      data: {
        projectCode: data.projectCode.trim(),
        name: data.name.trim(),
        description: data.description?.trim() || null,

        clientId: data.clientId || null,

        estimatedHours: data.estimatedHours ?? null,

        budget: data.budget ?? null,

        isBillable: data.isBillable,

        status: data.status,

        createdBy: userId,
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
        type: ProjectActivityType.PROJECT_CREATED,
        entityType: "PROJECT",
        entityId: project.id,
        title: "Project created",
        description: `Created project "${project.name}"`,
      },
      tx,
    );

    return project;
  });
}
