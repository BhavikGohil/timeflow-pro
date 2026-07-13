import { z } from "zod";

export const taskStatusItemSchema = z.object({
  status: z.string(),

  count: z.number(),
});

export const taskStatusSummarySchema = z.object({
  totalTasks: z.number(),

  todo: z.number(),

  inProgress: z.number(),

  inReview: z.number(),

  blocked: z.number(),

  completed: z.number(),

  cancelled: z.number(),

  overdue: z.number(),

  chart: z.array(taskStatusItemSchema),
});

export const taskStatusResponseSchema = z.object({
  summary: taskStatusSummarySchema,
});

export type TaskStatusSummary = z.infer<typeof taskStatusSummarySchema>;

export type TaskStatusResponse = z.infer<typeof taskStatusResponseSchema>;
