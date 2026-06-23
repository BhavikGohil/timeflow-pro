export interface User {
  id: string;

  firstName: string;
  lastName: string;

  email: string;

  role: string;

  departmentId?: string | null;

  avatarUrl?: string | null;
  avatarPublicId?: string | null;

  isActive: boolean;

  createdAt: string;
  updatedAt: string;

  createdBy?: string | null;
  updatedBy?: string | null;
}