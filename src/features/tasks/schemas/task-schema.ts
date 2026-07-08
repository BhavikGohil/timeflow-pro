import { z } from "zod";

export const taskSchema = z.object({
  name: z
    .string()
    .min(3, "Task name must be at least 3 characters.")
    .max(200, "Task name cannot exceed 200 characters."),

  description: z.string().optional(),

  status: z.enum([
    "TODO",
    "IN_PROGRESS",
    "IN_REVIEW",
    "BLOCKED",
    "COMPLETED",
    "CANCELLED",
  ]),

  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),

  progress: z.number().min(0).max(100),

  estimatedHours: z.number().nullable().optional(),

  actualHours: z.number().nullable().optional(),

  startDate: z.string().nullable().optional(),

  dueDate: z.string().nullable().optional(),

  assignedToId: z.string().nullable().optional(),
});

export const createTaskSchema = z.object({
  name: z
    .string()
    .min(3, "Task name must be at least 3 characters.")
    .max(200, "Task name cannot exceed 200 characters."),

  description: z.string().optional(),

  status: z.enum([
    "TODO",
    "IN_PROGRESS",
    "IN_REVIEW",
    "BLOCKED",
    "COMPLETED",
    "CANCELLED",
  ]),

  priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),

  progress: z.number().min(0).max(100),

  estimatedHours: z.number().nullable().optional(),

  actualHours: z.number().nullable().optional(),

  startDate: z.string().nullable().optional(),

  dueDate: z.string().nullable().optional(),

  assignedToId: z.string().nullable().optional(),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export type TaskFormData = z.infer<typeof taskSchema>;
