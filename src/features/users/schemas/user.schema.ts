import { z } from "zod";

export const userSchema = z.object({
  employeeCode: z.string().min(1),

  firstName: z.string().min(2),

  lastName: z.string().min(2),

  email: z.email(),

  designation: z.string().optional(),

  role: z.enum([
    "ADMIN",
    "FINANCE_MANAGER",
    "PROJECT_MANAGER",
    "TEAM_LEAD",
    "EMPLOYEE",
  ]),

  status: z.enum([
    "ACTIVE",
    "INACTIVE",
    "SUSPENDED",
  ]),

  departmentId: z.string().optional(),
});

export const createUserSchema = z
  .object({
    firstName: z.string().min(2),
    lastName: z.string().min(2),
    email: z.email(),
    phone: z.string().optional(),
    role: z.string(),
    department: z.string().optional(),
    status: z.boolean(),
    password: z.string().min(8),
    confirmPassword: z.string(),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      path: ["confirmPassword"],
      message: "Passwords do not match",
    }
  );


export type UserFormValues =
  z.infer<typeof userSchema>;

  export type CreateUserForm =
  z.infer<typeof createUserSchema>;