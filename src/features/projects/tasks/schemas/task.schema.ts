import { z } from "zod";
import { TaskPriority, TaskStatus } from "@prisma/client";

const optionalDate = z.union([z.date(), z.null()]).optional();

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters.")
    .max(200, "Title is too long."),

  description: z.string().trim().max(5000).optional(),

  status: z.nativeEnum(TaskStatus).default(TaskStatus.TODO),

  priority: z.nativeEnum(TaskPriority).default(TaskPriority.MEDIUM),

  assigneeId: z.string().uuid().nullable().optional(),

  estimatedHours: z.number().min(0).nullable().optional(),

  startDate: optionalDate,

  dueDate: optionalDate,
});

export const updateTaskSchema = createTaskSchema.partial().extend({
  actualHours: z.number().min(0).nullable().optional(),
});

export type CreateTaskSchema = z.infer<typeof createTaskSchema>;

export type UpdateTaskSchema = z.infer<typeof updateTaskSchema>;
