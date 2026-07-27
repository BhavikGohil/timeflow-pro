import type { TaskPriority, TaskStatus } from "@prisma/client";

export interface TaskComment {
  id: string;

  taskId: string;

  userId: string;

  comment: string;

  createdAt: string;

  updatedAt: string;

  deletedAt: string | null;

  user: {
    id: string;
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
  };
}

export interface TaskAttachment {
  id: string;
  fileName: string;
  fileUrl: string;
  fileSize: number | null;
  uploadedById: string | null;
  createdAt: string;
}

export interface TaskChecklist {
  id: string;
  title: string;
  completed: boolean;
  sortOrder: number;
}

export interface TaskActivity {
  id: string;
  action: string;
  metadata?: unknown;
  createdAt: string;
}

export interface Task {
  id: string;

  name: string;

  description?: string | null;

  status: TaskStatus;

  priority: TaskPriority;

  progress: number;

  estimatedHours?: number | null;

  actualHours?: number | null;

  startDate?: string | null;

  dueDate?: string | null;

  completedAt?: string | null;

  assignedTo?: {
    id: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string | null;
    designation?: string | null;
  } | null;

  project?: {
    id: string;
    name: string;
    projectCode: string;
  };

  comments: TaskComment[];
  attachments: TaskAttachment[];
  checklists: TaskChecklist[];
  activities: TaskActivity[];

  createdAt: string;
  updatedAt: string;
}
