import { prisma } from "@/lib/prisma";

interface Props {
  projectId: string;

  memberId: string;

  allocationPercentage: number;
}

export async function updateAllocation({
  projectId,
  memberId,
  allocationPercentage,
}: Props) {
  const member = await prisma.projectMember.findFirst({
    where: {
      id: memberId,
      projectId,
    },
  });

  if (!member) {
    throw new Error("Project member not found.");
  }

  return prisma.projectMember.update({
    where: {
      id: memberId,
    },

    data: {
      allocationPercentage,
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
