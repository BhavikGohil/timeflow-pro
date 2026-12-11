import { z } from "zod";

export const updateTimeEntrySchema = z.object({
  description: z.string().trim().max(1000).optional(),

  billable: z.boolean(),

  hourlyRate: z.number().nullable().optional(),
});

export type UpdateTimeEntrySchema = z.infer<typeof updateTimeEntrySchema>;
