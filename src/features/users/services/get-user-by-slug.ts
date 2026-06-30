import { prisma } from "@/lib/prisma";

export async function getUserBySlug(slug: string) {
  const employeeCode = slug.split("-")[0].toUpperCase();

  const user = await prisma.user.findFirst({
    where: {
      employeeCode,
      deletedAt: null,
    },
    include: {
      department: true,
    },
  });

  if (!user) return null;

  return {
    ...user,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
    department: user.department
      ? {
          id: user.department.id,
          name: user.department.name,
          code: user.department.code,
        }
      : null,
  };
}