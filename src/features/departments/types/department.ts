import { UserRole, UserStatus } from "@prisma/client";

// export interface Department {
//   id: string;
//   name: string;
//   code: string;
//   description: string | null;

//   createdAt: string;
//   updatedAt: string;
//   deletedAt: string | null;
// }

export interface DepartmentFormValues {
  name: string;
  code: string;
  description?: string;
}

export interface DepartmentFilters {
  search?: string;

  page?: number;
  limit?: number;

  sortBy?: string;
  sortOrder?: "asc" | "desc";

  deleted?: boolean;
}

export interface Department {
  id: string;

  name: string;

  code: string;

  description: string | null;

  createdAt: string;

  updatedAt: string;

  deletedAt: string | null;

  createdBy: string | null;

  updatedBy: string | null;

  _count?: {
    users: number;
  };
}

export interface DepartmentUser {
  id: string;

  employeeCode: string;

  firstName: string;

  lastName: string;

  email: string;

  designation: string | null;

  role: UserRole;

  status: UserStatus;

  createdAt: string;
}

export interface DepartmentDetails extends Department {
  users: DepartmentUser[];
}

export interface DepartmentPagination {
  page: number;

  limit: number;

  total: number;

  totalPages: number;
}

export interface DepartmentListResponse {
  items: Department[];

  pagination: DepartmentPagination;
}

export interface GetDepartmentsParams {
  page?: number;

  limit?: number;

  search?: string;

  deleted?: boolean;

  sortBy?: "name" | "code" | "createdAt" | "updatedAt";

  sortOrder?: "asc" | "desc";
}

export interface CreateDepartmentRequest {
  name: string;

  code: string;

  description?: string;
}

export interface UpdateDepartmentRequest {
  name?: string;

  code?: string;

  description?: string;
}

export interface BulkDeleteDepartmentRequest {
  ids: string[];
}

export interface BulkDeleteDepartmentResponse {
  deleted: number;

  totalRequested: number;

  skipped: {
    id: string;

    name: string;

    reason: string;
  }[];
}