import { prisma } from "@/lib/prisma";

interface GetProjectOptions {
  id: string;
  includeArchived?: boolean;
}

export async function getProject({
  id,
  includeArchived = false,
}: GetProjectOptions) {
  const project = await prisma.project.findFirst({
    where: {
      id,
      ...(includeArchived
        ? {}
        : {
            deletedAt: null,
          }),
    },

    include: {
      client: {
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          contactPerson: true,
        },
      },

      members: {
        include: {
          user: {
            select: {
              id: true,
              employeeCode: true,
              firstName: true,
              lastName: true,
              email: true,
              designation: true,
              avatarUrl: true,
              role: true,
              status: true,
            },
          },
        },
        orderBy: {
          createdAt: "asc",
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

  if (!project) {
    throw new Error("Project not found.");
  }

  return project;
}
