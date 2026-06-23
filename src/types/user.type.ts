// types/user.type.ts

export interface User {
  id: string;

  firstName: string;
  lastName: string;

  email: string;

  role: string;

  departmentId?: string;

  avatar?: string;

  isActive: boolean;

  createdAt: string;
  updatedAt: string;

  createdBy?: string;
  updatedBy?: string;
}