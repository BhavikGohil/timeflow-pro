import { z } from "zod";

export const commentSchema = z.object({
  comment: z
    .string()
    .trim()
    .min(1, "Comment is required.")
    .max(2000, "Comment is too long."),
});

export type CommentFormData = z.infer<typeof commentSchema>;
