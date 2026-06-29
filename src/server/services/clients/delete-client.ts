import { prisma } from "@/lib/prisma";

import { ActivityAction } from "@/features/activity/types/activity-action";

export async function deleteClient(
  id: string,
  currentUserId: string,
) {
  const client = await prisma.client.findFirst({
    where: {
      id,
      deletedAt: null,
    },
    include: {
      _count: {
        select: {
          projects: true,
        },
      },
    },
  });

  if (!client) {
    throw new Error("Client not found");
  }

  if (client._count.projects > 0) {
    throw new Error(
      "Cannot delete a client that has projects.",
    );
  }

  await prisma.$transaction(async (tx) => {
    await tx.client.update({
      where: {
        id,
      },
      data: {
        deletedAt: new Date(),

        updatedBy: currentUserId,
      },
    });

    await tx.activityLog.create({
      data: {
        userId: currentUserId,

        performedBy: currentUserId,

        entityType: "CLIENT",

        entityId: id,

        action: ActivityAction.CLIENT_DELETED,

        description: `Deleted client ${client.name}`,
      },
    });
  });
}