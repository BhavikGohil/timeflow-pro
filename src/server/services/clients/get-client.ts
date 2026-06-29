import { prisma } from "@/lib/prisma";

export async function getClient(id: string) {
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
    throw new Error("Client not found.");
  }

  return client;
}