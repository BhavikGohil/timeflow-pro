import { UserRole, UserStatus } from "@prisma/client";

export interface Department {
  id: string;
  name: string;
  code: string;
}

export interface User {
  id: string;

  employeeCode: string;

  firstName: string;
  lastName: string;

  email: string;

  designation: string | null;

  departmentId: string | null;

  department: Department | null;

  role: UserRole;

  status: UserStatus;

  createdAt: Date;
  updatedAt: Date;
}

export type CreateUserPayload = {
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  designation?: string | null;
  departmentId?: string | null;
  role: UserRole;
  status: UserStatus;
};

export type UpdateUserPayload = Partial<CreateUserPayload>;