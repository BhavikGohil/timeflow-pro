import { ProjectStatus } from "@prisma/client";

export interface Project {
  id: string;
  projectCode: string;
  name: string;
  description: string | null;

  clientId: string | null;
  estimatedHours: number | null;
  budget: number | null;

  isBillable: boolean;

  status: ProjectStatus;

  createdAt: string;
  updatedAt: string;

  deletedAt: string | null;

  createdBy: string | null;
  updatedBy: string | null;
}

export interface ProjectFormData {
  projectCode: string;
  name: string;
  description?: string;

  clientId?: string;

  estimatedHours?: number;

  budget?: number;

  isBillable: boolean;

  status: ProjectStatus;
}

export interface GetProjectsParams {
  page?: number;
  limit?: number;

  search?: string;

  clientId?: string;

  status?: ProjectStatus;

  sortBy?: keyof Project;

  sortOrder?: "asc" | "desc";
}

export interface ProjectListResponse {
  data: Project[];

  total: number;

  page: number;

  limit: number;

  totalPages: number;
}
