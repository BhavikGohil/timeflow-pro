import { prisma } from "@/lib/prisma";

import type { CreateClientInput } from "@/features/clients/schemas/client-schema";

interface CreateClientOptions {
  data: CreateClientInput;
  userId: string;
}

export async function createClient({
  data,
  userId,
}: CreateClientOptions) {
  const existingName = await prisma.client.findFirst({
    where: {
      deletedAt: null,
      name: {
        equals: data.name,
        mode: "insensitive",
      },
    },
  });

  if (existingName) {
    throw new Error("Client name already exists.");
  }

  if (data.email) {
    const existingEmail = await prisma.client.findFirst({
      where: {
        deletedAt: null,
        email: {
          equals: data.email,
          mode: "insensitive",
        },
      },
    });

    if (existingEmail) {
      throw new Error("Email already exists.");
    }
  }

  return prisma.$transaction(async (tx) => {
    const client = await tx.client.create({
      data: {
        name: data.name,
        contactPerson: data.contactPerson ?? null,
        email: data.email ?? null,
        phone: data.phone ?? null,
        createdBy: userId,
        updatedBy: userId,
      },
    });

    await tx.activity_logs.create({
      data: {
        entityType: "CLIENT",
        entityId: client.id,
        action: "CLIENT_CREATED",
        description: `Client "${client.name}" created.`,
        performedBy: userId,
      },
    });

    return client;
  });
}