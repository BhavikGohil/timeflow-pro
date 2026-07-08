import { z } from "zod";

export const taskChecklistSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required.")
    .max(255, "Title is too long."),
});

export type TaskChecklistInput = z.infer<typeof taskChecklistSchema>;
