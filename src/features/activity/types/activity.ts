import { TaskActivityUser } from "@/features/task-activities/types/task-activity.type";

export interface ActivityLog {
  id: string;

  userId: string | null;

  entityType: string;

  entityId: string | null;

  action: string;

  description: string;

  createdAt: string;

  user?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
}

export interface ActivityResponse {
  items: ActivityLog[];

  total: number;

  page: number;

  limit: number;

  totalPages: number;
}

export interface TaskActivity {
  id: string;
  taskId: string;
  userId: string;

  type: TaskActivityType;

  field: string | null;

  oldValue: string | null;

  newValue: string | null;

  createdAt: string;

  user: TaskActivityUser;
}
export type TaskActivityType =
  | "CREATED"
  | "TASK_MOVED"
  | "STATUS_CHANGED"
  | "PRIORITY_CHANGED"
  | "TITLE_CHANGED"
  | "DESCRIPTION_CHANGED"
  | "DUE_DATE_CHANGED"
  | "ASSIGNEE_CHANGED"
  | "ASSIGNEE_ADDED"
  | "ASSIGNEE_REMOVED"
  | "COMMENT_ADDED"
  | "COMMENT_UPDATED"
  | "COMMENT_DELETED"
  | "ATTACHMENT_ADDED"
  | "ATTACHMENT_DELETED"
  | "CHECKLIST_UPDATED"
  | "MILESTONE_CREATED"
  | "MILESTONE_COMPLETED";
