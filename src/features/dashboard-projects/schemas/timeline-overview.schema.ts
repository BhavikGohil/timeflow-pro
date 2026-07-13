import { ProjectStatus } from "@prisma/client";
import { z } from "zod";

export const timelineOverviewSchema = z.object({
  id: z.string(),
  projectCode: z.string(),
  projectName: z.string(),
  status: z.nativeEnum(ProjectStatus),
  startDate: z.coerce.date().nullable(),
  dueDate: z.coerce.date().nullable(),
  progress: z.number(),
  daysRemaining: z.number().nullable(),
});

export const timelineOverviewResponseSchema = z.object({
  timelines: z.array(timelineOverviewSchema),
});

export type TimelineOverview = z.infer<typeof timelineOverviewSchema>;

export type TimelineOverviewResponse = z.infer<
  typeof timelineOverviewResponseSchema
>;
