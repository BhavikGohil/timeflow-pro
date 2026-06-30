import { z } from "zod";

export const changeUserStatusSchema = z.object({
  status: z.enum([
    "ACTIVE",
    "INACTIVE",
    "SUSPENDED",
  ]),
});

export type ChangeUserStatusValues = z.infer<
  typeof changeUserStatusSchema
>;