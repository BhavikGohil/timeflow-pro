import { z } from "zod";

export const bulkDeleteDepartmentSchema = z.object({
  ids: z
    .array(z.string().cuid())
    .min(1, "Select at least one department"),
});

export type BulkDeleteDepartmentInput =
  z.infer<typeof bulkDeleteDepartmentSchema>;