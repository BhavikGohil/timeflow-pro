import { prisma } from "@/lib/prisma";

export async function getDepartment(id: string) {
  const department = await prisma.department.findFirst({
    where: {
      id,
      deletedAt: null,
    },

    include: {
      users: {
        where: {
          deletedAt: null,
        },

        select: {
          id: true,
          employeeCode: true,
          firstName: true,
          lastName: true,
          email: true,
          designation: true,
          role: true,
          status: true,
          createdAt: true,
        },

        orderBy: {
          firstName: "asc",
        },
      },

      _count: {
        select: {
          users: {
            where: {
              deletedAt: null,
            },
          },
        },
      },
    },
  });

  if (!department) {
    throw new Error("Department not found");
  }

  return department;
}