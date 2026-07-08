import { prisma } from "@/lib/prisma";

import type { MemberFormData } from "@/features/projects-members/schemas/member-schema";

interface Props {
  projectId: string;
  data: MemberFormData;
}

export async function addMember({ projectId, data }: Props) {
  const existing = await prisma.projectMember.findUnique({
    where: {
      projectId_userId: {
        projectId,
        userId: data.userId,
      },
    },
  });

  if (existing) {
    throw new Error("User is already a project member.");
  }

  return prisma.projectMember.create({
    data: {
      projectId,
      userId: data.userId,
      allocationPercentage: data.allocationPercentage,
    },
    include: {
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          designation: true,
          avatarUrl: true,
        },
      },
    },
  });
}
