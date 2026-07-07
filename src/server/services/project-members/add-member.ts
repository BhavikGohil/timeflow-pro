import { prisma } from "@/lib/prisma";

import type { MemberFormData } from "@/features/projects-members/schemas/member-schema";

interface Props {
  projectId: string;

  data: MemberFormData;
}

export async function addMember({ projectId, data }: Props) {
  const exists = await prisma.projectMember.findFirst({
    where: {
      projectId,
      userId: data.userId,
    },
  });

  if (exists) {
    throw new Error("Member already exists in this project.");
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
