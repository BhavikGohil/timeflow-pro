import { z } from "zod";

/**
 * Base Department Schema
 */
export const departmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Department name must be at least 2 characters")
    .max(100, "Department name cannot exceed 100 characters"),

  code: z
    .string()
    .trim()
    .min(2, "Department code must be at least 2 characters")
    .max(20, "Department code cannot exceed 20 characters")
    .transform((value) => value.toUpperCase()),

  description: z
    .string()
    .trim()
    .max(500, "Description cannot exceed 500 characters")
    .optional()
    .or(z.literal("")),
});

/**
 * Create Department
 */
export const createDepartmentSchema = departmentSchema;

/**
 * Update Department
 */
export const updateDepartmentSchema = departmentSchema.partial();

/**
 * Bulk Delete
 */
export const bulkDeleteDepartmentSchema = z.object({
  ids: z
    .array(z.string().cuid())
    .min(1, "Please select at least one department"),
});

/**
 * Types
 */
export type DepartmentFormValues = z.infer<typeof departmentSchema>;

export type CreateDepartmentInput = z.infer<
  typeof createDepartmentSchema
>;

export type UpdateDepartmentInput = z.infer<
  typeof updateDepartmentSchema
>;

export type BulkDeleteDepartmentInput = z.infer<
  typeof bulkDeleteDepartmentSchema
>;