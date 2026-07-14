import { z } from "zod";

const timelineEventType = z.enum(["PROJECT", "MILESTONE", "TASK"]);

const timelineEventStatus = z.enum([
  "NOT_STARTED",
  "IN_PROGRESS",
  "COMPLETED",
  "ON_HOLD",
  "OVERDUE",
  "CANCELLED",
]);

export const timelineFilterSchema = z.object({
  projectId: z.string().optional(),

  type: timelineEventType.optional(),

  status: timelineEventStatus.optional(),

  from: z.string().optional(),

  to: z.string().optional(),
});

export type TimelineFilterSchema = z.infer<typeof timelineFilterSchema>;
