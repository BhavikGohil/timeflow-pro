import { ProjectActivityType } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import { createProjectActivity } from "@/server/services/projects/activities/create-project-activity";

interface Props {
  projectId: string;

  memberId: string;

  userId: string; // Logged-in user performing the action
}

export async function removeMember({
  projectId,
  memberId,
  userId,
}: Props) {
  return prisma.$transaction(async (tx) => {
    const member = await tx.projectMember.findFirst({
      where: {
        id: memberId,
        projectId,
      },
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    if (!member) {
      throw new Error("Project member not found.");
    }

    await tx.projectMember.delete({
      where: {
        id: memberId,
      },
    });

    await createProjectActivity(
      {
        projectId,
        userId,

        type: ProjectActivityType.MEMBER_REMOVED,

        entityType: "PROJECT_MEMBER",
        entityId: member.id,

        title: "Member removed",

        description: `${member.user.firstName} ${member.user.lastName} was removed from the project.`,
      },
      tx,
    );

    return member;
  });
}