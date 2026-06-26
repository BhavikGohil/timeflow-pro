export interface Department {
  id: string;
  name: string;
  code: string;
  description: string | null;

  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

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