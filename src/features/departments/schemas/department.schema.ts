import { z } from "zod";

export const createDepartmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100),

  code: z
    .string()
    .trim()
    .min(2, "Code must be at least 2 characters")
    .max(20),

  description: z
    .string()
    .trim()
    .max(500)
    .optional()
    .or(z.literal("")),
});

export const updateDepartmentSchema = createDepartmentSchema.partial();

export type CreateDepartmentInput =
  z.infer<typeof createDepartmentSchema>;

export type UpdateDepartmentInput =
  z.infer<typeof updateDepartmentSchema>;