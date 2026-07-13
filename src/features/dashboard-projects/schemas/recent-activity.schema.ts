import { z } from "zod";

export const recentActivitySchema = z.object({
  id: z.string(),
  type: z.enum(["PROJECT", "TASK"]),
  activityType: z.string(),
  title: z.string(),
  projectId: z.string(),
  projectName: z.string(),
  userId: z.string().nullable(),
  userName: z.string().nullable(),
  userAvatarUrl: z.string().nullable(),
  createdAt: z.coerce.date(),
});

export const recentActivityResponseSchema = z.object({
  activities: z.array(recentActivitySchema),
});

export type RecentActivity = z.infer<typeof recentActivitySchema>;

export type RecentActivityResponse = z.infer<
  typeof recentActivityResponseSchema
>;
