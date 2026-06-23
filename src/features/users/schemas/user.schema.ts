import {
  UserRole,
  UserStatus,
} from "@prisma/client";

import { z } from "zod";

export const userSchema = z.object({
  firstName: z
    .string()
    .min(2),

  lastName: z
    .string()
    .min(2),

  email: z
    .string()
    .email(),

  employeeCode: z
    .string()
    .min(1),

  designation: z
    .string()
    .min(1),

  role: z.nativeEnum(UserRole),

  status: z.nativeEnum(UserStatus),

  departmentId: z
    .string()
    .optional(),
});

export type UserFormValues =
  z.infer<typeof userSchema>;