import { z } from "zod";

export const taskCommentSchema = z.object({
  comment: z
    .string()
    .trim()
    .min(1, "Comment is required.")
    .max(2000, "Comment is too long."),
});

export type TaskCommentInput = z.infer<typeof taskCommentSchema>;
