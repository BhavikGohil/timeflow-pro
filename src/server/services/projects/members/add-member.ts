import { prisma } from "@/lib/prisma";

import { ProjectActivityType } from "@prisma/client";

import type { MemberFormData } from "@/features/projects/members/schemas/member-schema";

import { createProjectActivity } from "@/server/services/projects/activities/create-project-activity";

interface Props {
  projectId: string;
  userId: string; // Logged-in user performing the action
  data: MemberFormData;
}

export async function addMember({
  projectId,
  userId,
  data,
}: Props) {
  return prisma.$transaction(async (tx) => {
    const existing = await tx.projectMember.findUnique({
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

    const member = await tx.projectMember.create({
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

    await createProjectActivity(
      {
        projectId,
        userId,
        type: ProjectActivityType.MEMBER_ADDED,

        entityType: "PROJECT_MEMBER",
        entityId: member.id,

        title: "Member added",

        description: `${member.user.firstName} ${member.user.lastName} was added to the project.`,
      },
      tx,
    );

    return member;
  });
}