import { ProjectStatus } from "@prisma/client";
import { z } from "zod";

export const createProjectSchema = z.object({
  projectCode: z
    .string()
    .trim()
    .min(2)
    .max(30),

  name: z
    .string()
    .trim()
    .min(2)
    .max(150),

  description: z
    .string()
    .max(5000)
    .optional()
    .nullable(),

  clientId: z
    .string()
    .cuid()
    .optional()
    .nullable(),

  estimatedHours: z
    .number()
    .int()
    .min(0)
    .optional()
    .nullable(),

  budget: z
    .number()
    .min(0)
    .optional()
    .nullable(),

  isBillable: z.boolean(),

  status: z.nativeEnum(ProjectStatus),
});

export const updateProjectSchema =
  createProjectSchema.partial();

export type CreateProjectInput =
  z.infer<typeof createProjectSchema>;

export type UpdateProjectInput =
  z.infer<typeof updateProjectSchema>;