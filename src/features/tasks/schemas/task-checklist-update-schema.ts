import { z } from "zod";

export const updateTaskChecklistSchema = z.object({
  title: z.string().min(1).optional(),

  completed: z.boolean().optional(),
});

export type UpdateTaskChecklistInput = z.infer<
  typeof updateTaskChecklistSchema
>;
