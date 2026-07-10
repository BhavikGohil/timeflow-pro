import { z } from "zod";

export const projectDashboardSummarySchema = z.object({
  totalProjects: z.number(),

  activeProjects: z.number(),

  completedProjects: z.number(),

  onHoldProjects: z.number(),

  archivedProjects: z.number(),

  totalClients: z.number(),

  totalMembers: z.number(),

  totalTasks: z.number(),

  completedTasks: z.number(),

  overdueTasks: z.number(),

  totalBudget: z.number(),

  averageProgress: z.number(),
});

export const projectDashboardResponseSchema = z.object({
  summary: projectDashboardSummarySchema,
});

export type ProjectDashboardSummary = z.infer<
  typeof projectDashboardSummarySchema
>;

export type ProjectDashboardResponse = z.infer<
  typeof projectDashboardResponseSchema
>;
