export interface CreateDepartmentDto {
  name: string;
  code: string;
  description?: string;
}

export interface UpdateDepartmentDto {
  name?: string;
  code?: string;
  description?: string;
}

export interface GetDepartmentsDto {
  page: number;

  limit: number;

  search?: string;

  sortBy?: string;

  sortOrder?: "asc" | "desc";

  deleted?: boolean;
}