import { z } from "zod";

export const memberSchema = z.object({
  userId: z.string().cuid(),

  allocationPercentage: z.number().min(0).max(100),
});

export type MemberFormValues = z.infer<typeof memberSchema>;
export type MemberFormData = z.infer<typeof memberSchema>;
