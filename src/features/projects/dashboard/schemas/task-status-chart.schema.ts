import { z } from "zod";

export const taskStatusChartItemSchema = z.object({
  status: z.string(),
  count: z.number(),
});

export const taskStatusChartSummarySchema = z.object({
  totalTasks: z.number(),
  completedTasks: z.number(),
  overdueTasks: z.number(),
  chart: z.array(taskStatusChartItemSchema),
});

export const taskStatusChartResponseSchema = z.object({
  summary: taskStatusChartSummarySchema,
});

export type TaskStatusChartSummary = z.infer<
  typeof taskStatusChartSummarySchema
>;

export type TaskStatusChartResponse = z.infer<
  typeof taskStatusChartResponseSchema
>;
