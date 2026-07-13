import { z } from "zod";

export const completionTrendSchema = z.object({
  date: z.string(),
  createdTasks: z.number(),
  completedTasks: z.number(),
});

export const projectAnalyticsSchema = z.object({
  completionTrend: z.array(completionTrendSchema),
});

export type ProjectAnalyticsSchema = z.infer<typeof projectAnalyticsSchema>;
