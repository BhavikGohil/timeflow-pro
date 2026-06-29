import { prisma } from "@/lib/prisma";
import { ActivityAction } from "@/features/activity/types/activity-action";
import { UpdateClientInput } from "@/features/clients/schemas/client-schema";

export async function updateClient(
  id: string,
  data: UpdateClientInput,
  currentUserId: string,
) {
  const existingClient = await prisma.client.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });

  if (!existingClient) {
    throw new Error("Client not found");
  }

  const duplicateClient = await prisma.client.findFirst({
    where: {
      deletedAt: null,
      id: {
        not: id,
      },
      OR: [
        {
          name: data.name,
        },
        ...(data.email
          ? [
              {
                email: data.email,
              },
            ]
          : []),
      ],
    },
  });

  if (duplicateClient) {
    if (
      data.name &&
      duplicateClient.name.toLowerCase() === data.name.toLowerCase()
    ) {
      throw new Error("Client name already exists");
    }

    if (
      data.email &&
      duplicateClient.email?.toLowerCase() === data.email.toLowerCase()
    ) {
      throw new Error("Email already exists");
    }
  }

  return prisma.$transaction(async (tx) => {
    const client = await tx.client.update({
      where: {
        id,
      },
      data: {
        ...(data.name && {
          name: data.name.trim(),
        }),
        ...(data.contactPerson !== undefined && {
          contactPerson: data.contactPerson.trim() || null,
        }),
        ...(data.email !== undefined && {
          email: data.email.trim() || null,
        }),
        ...(data.phone !== undefined && {
          phone: data.phone.trim() || null,
        }),
        updatedBy: currentUserId,
      },
    });

    await tx.activityLog.create({
      data: {
        userId: currentUserId,
        performedBy: currentUserId,
        entityType: "CLIENT",
        entityId: client.id,
        action: ActivityAction.CLIENT_UPDATED,
        description: `Updated client ${client.name}`,
      },
    });

    return client;
  });
}
