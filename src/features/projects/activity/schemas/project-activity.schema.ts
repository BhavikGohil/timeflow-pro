import { ProjectActivityType } from "@prisma/client";

import { z } from "zod";

export const projectActivitySchema = z.object({
  id: z.string(),

  type: z.nativeEnum(ProjectActivityType),

  title: z.string(),

  description: z.string().nullable(),

  projectId: z.string(),

  projectName: z.string(),

  userId: z.string(),

  userName: z.string(),

  userAvatarUrl: z.string().nullable(),

  createdAt: z.coerce.date(),
});

export const projectActivityResponseSchema = z.object({
  activities: z.array(projectActivitySchema),

  total: z.number(),
});
