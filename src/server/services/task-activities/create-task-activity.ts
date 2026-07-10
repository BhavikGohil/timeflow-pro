import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import {
  createTaskActivitySchema,
  type CreateTaskActivitySchema,
} from "../../../features/task-activities/validations/task-activity-schema";

export async function createTaskActivity(
  input: CreateTaskActivitySchema,
  tx?: Prisma.TransactionClient,
) {
  const data = createTaskActivitySchema.parse(input);

  const client = tx ?? prisma;

  return client.taskActivity.create({
    data: {
      taskId: data.taskId,
      userId: data.userId,
      type: data.type,
      field: data.field,
      oldValue: data.oldValue,
      newValue: data.newValue,
    },
  });
}
