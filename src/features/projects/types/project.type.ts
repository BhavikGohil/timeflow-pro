import { ProjectStatus } from "@prisma/client";

export interface ProjectClient {
  id: string;
  name: string;
}

export interface ProjectCounts {
  members: number;
  tasks: number;
}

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

export interface ProjectDetails extends Project {
  client: ProjectClient | null;
  _count: ProjectCounts;
}

export interface ProjectFormData {
  projectCode: string;
  name: string;
  description?: string | null;
  clientId?: string | null;
  estimatedHours?: number | null;
  budget?: number | null;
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

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ProjectListResponse {
  items: ProjectDetails[];
  pagination: Pagination;
}

export interface ProjectActivity {
  id: string;
  source: "PROJECT" | "TASK";
  type: string;
  title: string;
  description: string | null;
  metadata: unknown;
  createdAt: Date;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
  };
}
