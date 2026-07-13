import { z } from "zod";

export const teamRoleSummarySchema = z.object({
  role: z.string(),
  count: z.number(),
});

export const teamWorkloadSummarySchema = z.object({
  userId: z.string(),
  name: z.string(),
  avatarUrl: z.string().nullable(),
  assignedTasks: z.number(),
  completedTasks: z.number(),
  activeProjects: z.number(),
});

export const teamSummarySchema = z.object({
  totalMembers: z.number(),
  totalProjectManagers: z.number(),
  totalTeamLeads: z.number(),
  totalEmployees: z.number(),
  roleDistribution: z.array(teamRoleSummarySchema),
  workload: z.array(teamWorkloadSummarySchema),
});

export const teamSummaryResponseSchema = z.object({
  summary: teamSummarySchema,
});

export type TeamSummary = z.infer<typeof teamSummarySchema>;
export type TeamSummaryResponse = z.infer<typeof teamSummaryResponseSchema>;
