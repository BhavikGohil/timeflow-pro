import { ProjectStatus } from "@prisma/client";
import { z } from "zod";

export const createProjectSchema = z.object({
  projectCode: z.string().trim().min(2).max(30),

  name: z.string().trim().min(2).max(150),

  description: z.string().max(5000).optional(),

  clientId: z.string().cuid().optional(),

  estimatedHours: z.number().int().min(0).optional(),

  budget: z.number().min(0).optional(),

  isBillable: z.boolean(),

  status: z.nativeEnum(ProjectStatus),
});

export const updateProjectSchema = createProjectSchema.partial();

export type CreateProjectInput = z.infer<typeof createProjectSchema>;

export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
