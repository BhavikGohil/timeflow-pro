export type UserStatus = "ACTIVE" | "INACTIVE";

export type UserRole =
  | "ADMIN"
  | "FINANCE_MANAGER"
  | "PROJECT_MANAGER"
  | "TEAM_LEAD"
  | "EMPLOYEE";

export interface User {
  id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  designation: string;

  departmentId: string;
  department?: {
    id: string;
    name: string;
  };

  role: UserRole;
  status: UserStatus;

  createdAt: string;
  updatedAt: string;
}
export interface Department {
  id: string;
  name: string;
}

export type CreateUserPayload = Omit<
  User,
  "id" | "department" | "createdAt" | "updatedAt"
>;

export type UpdateUserPayload = Partial<CreateUserPayload>;
