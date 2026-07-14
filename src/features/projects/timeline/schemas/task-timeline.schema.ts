import { z } from "zod";

export const taskTimelineSchema = z.object({
  projectId: z.string().optional(),

  assignedToId: z.string().optional(),

  status: z
    .enum([
      "TODO",
      "IN_PROGRESS",
      "IN_REVIEW",
      "BLOCKED",
      "COMPLETED",
      "CANCELLED",
    ])
    .optional(),

  from: z.string().optional(),

  to: z.string().optional(),
});

export type TaskTimelineSchema = z.infer<typeof taskTimelineSchema>;
