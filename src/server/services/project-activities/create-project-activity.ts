
import { Prisma, ProjectActivityType } from "@prisma/client";
import { prisma } from "@/lib/prisma";

interface Props {
  projectId: string;

  userId: string;

  type: ProjectActivityType;

  entityType: string;

  entityId?: string;

  title: string;

  description?: string;

  metadata?: Prisma.InputJsonValue;
}

export async function createProjectActivity(
  {
    projectId,
    userId,
    type,
    entityType,
    entityId,
    title,
    description,
    metadata,
  }: Props,
  tx?: Prisma.TransactionClient,
) {
  const db = tx ?? prisma;

  return db.projectActivity.create({
    data: {
      projectId,
      userId,
      type,
      entityType,
      entityId,
      title,
      description,
      metadata,
    },
  });
}
