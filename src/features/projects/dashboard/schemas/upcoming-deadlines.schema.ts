import { z } from "zod";

export const upcomingDeadlineSchema = z.object({
  id: z.string(),
  title: z.string(),
  dueDate: z.coerce.date(),
  priority: z.string(),
  status: z.string(),
  projectId: z.string(),
  projectName: z.string(),
  assigneeId: z.string().nullable(),
  assigneeName: z.string().nullable(),
  assigneeAvatarUrl: z.string().nullable(),
  daysRemaining: z.number(),
});

export const upcomingDeadlinesResponseSchema = z.object({
  deadlines: z.array(upcomingDeadlineSchema),
});

export type UpcomingDeadline = z.infer<typeof upcomingDeadlineSchema>;

export type UpcomingDeadlinesResponse = z.infer<
  typeof upcomingDeadlinesResponseSchema
>;
