import { prisma } from "@/lib/prisma";

interface BulkDeleteClientsOptions {
  ids: string[];
  userId: string;
}

export async function bulkDeleteClients({
  ids,
  userId,
}: BulkDeleteClientsOptions) {
  if (!ids.length) {
    throw new Error("No clients selected.");
  }

  const clients = await prisma.client.findMany({
    where: {
      id: {
        in: ids,
      },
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

  const deletableClients = clients.filter(
    (client) => client._count.projects === 0,
  );

  const skippedClients = clients.filter(
    (client) => client._count.projects > 0,
  );

  await prisma.$transaction(async (tx) => {
    for (const client of deletableClients) {
      await tx.client.update({
        where: {
          id: client.id,
        },
        data: {
          deletedAt: new Date(),
          updatedBy: userId,
        },
      });

      await tx.activityLog.create({
        data: {
          entityType: "CLIENT",
          entityId: client.id,
          action: "CLIENT_DELETED",
          description: `Client "${client.name}" deleted.`,
          performedBy: userId,
        },
      });
    }
  });

  return {
    deleted: deletableClients.length,
    skipped: skippedClients.length,
    skippedIds: skippedClients.map((client) => client.id),
  };
}