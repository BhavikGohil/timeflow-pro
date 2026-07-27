import { TaskPriority, TaskStatus } from "@prisma/client";

export interface ProjectTask {
  id: string;

  projectId: string;

  name: string;

  description: string | null;

  status: TaskStatus;

  priority: TaskPriority;

  startDate: string | null;

  dueDate: string | null;

  estimatedHours: number | null;

  actualHours: number | null;

  progress: number;

  assignedToId: string | null;

  createdAt: string;

  updatedAt: string;
}

export interface CreateProjectTaskInput {
  name: string;
  description?: string;

  status?: TaskStatus;
  priority?: TaskPriority;

  estimatedHours?: number | null;

  assignedToId?: string | null;

  createdById?: string | null;
}

export interface UpdateProjectTaskInput extends Partial<CreateProjectTaskInput> {
  updatedById?: string | null;

  actualHours?: number | null;

  progress?: number;
}

export interface TaskFilters {
  search?: string;

  status?: TaskStatus;

  priority?: TaskPriority;

  assignedToId?: string;

  page?: number;

  limit?: number;
}
