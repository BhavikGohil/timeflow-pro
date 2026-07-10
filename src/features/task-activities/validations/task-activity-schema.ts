import { z } from "zod";
import { TaskActivityType } from "@prisma/client";

export const createTaskActivitySchema = z.object({
  taskId: z.string().cuid(),

  userId: z.string().cuid(),

  type: z.nativeEnum(TaskActivityType),

  field: z.string().optional(),

  oldValue: z.string().nullable().optional(),

  newValue: z.string().nullable().optional(),
});

export type CreateTaskActivitySchema = z.infer<typeof createTaskActivitySchema>;
