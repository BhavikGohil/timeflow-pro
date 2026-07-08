import { prisma } from "@/lib/prisma";

interface Props {
  projectId: string;
  taskId: string;
}

export async function getTask({ projectId, taskId }: Props) {
  const task = await prisma.task.findFirst({
    where: {
      id: taskId,
      projectId,
      deletedAt: null,
    },

    include: {
      assignedTo: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          avatarUrl: true,
          designation: true,
        },
      },

      createdBy: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },

      project: {
        select: {
          id: true,
          name: true,
          projectCode: true,
        },
      },

      comments: {
        where: {
          deletedAt: null,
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

        orderBy: {
          createdAt: "desc",
        },
      },

      attachments: {
        where: {
          deletedAt: null,
        },

        include: {
          uploadedBy: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
            },
          },
        },

        orderBy: {
          createdAt: "desc",
        },
      },

      checklists: {
        where: {
          deletedAt: null,
        },

        orderBy: {
          sortOrder: "asc",
        },
      },

      activities: {
        orderBy: {
          createdAt: "desc",
        },

        take: 50,
      },
    },
  });

  if (!task) {
    throw new Error("Task not found.");
  }

  return task;
}
