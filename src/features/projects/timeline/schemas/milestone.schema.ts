import { z } from "zod";

export const milestoneSchema = z.object({
  id: z.string(),

  projectId: z.string(),

  title: z.string().min(1),

  description: z.string().nullable(),

  dueDate: z.string().nullable(),

  completedAt: z.string().nullable(),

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

  milestoneOrder: z.number().nullable(),
});

export type MilestoneSchema = z.infer<typeof milestoneSchema>;
