import { z } from "zod";

export const projectProgressChartItemSchema = z.object({
  month: z.string(),

  createdProjects: z.number(),

  completedProjects: z.number(),
});

export const projectProgressChartResponseSchema = z.object({
  chart: z.array(projectProgressChartItemSchema),
});

export type ProjectProgressChartItem = z.infer<
  typeof projectProgressChartItemSchema
>;

export type ProjectProgressChartResponse = z.infer<
  typeof projectProgressChartResponseSchema
>;
