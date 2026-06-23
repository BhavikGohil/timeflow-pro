export type UserRole =
  | "ADMIN"
  | "HR"
  | "PROJECT_MANAGER"
  | "EMPLOYEE";

export interface User {
  id: string;

  firstName: string;
  lastName: string;

  email: string;
  phone?: string;

  role: UserRole;

  department?: string;

  status: boolean;

  createdAt: string;
  updatedAt: string;
}