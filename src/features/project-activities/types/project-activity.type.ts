export type ProjectActivityType =
  | "PROJECT_CREATED"
  | "PROJECT_UPDATED"
  | "MEMBER_ADDED"
  | "MEMBER_REMOVED"
  | "TASK_CREATED"
  | "TASK_UPDATED"
  | "TASK_COMPLETED"
  | "TASK_COMMENTED"
  | "TASK_ATTACHMENT"
  | "DOCUMENT_UPLOADED";

export interface ProjectActivityUser {
  id: string;
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
}

export interface ProjectActivity {
  id: string;

  type: ProjectActivityType;

  title: string;

  description: string;

  createdAt: string;

  user: ProjectActivityUser;
}

// export interface ProjectActivityListResponse {
//   activities: ProjectActivity[];
// }
export interface ProjectActivityListResponse {
  activities: ProjectActivity[];
}