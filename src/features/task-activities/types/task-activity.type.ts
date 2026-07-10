export interface TaskActivityUser {
  id: string;
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
}

export interface TaskActivity {
  id: string;
  taskId: string;
  userId: string;

  type: string;

  field: string | null;

  oldValue: string | null;

  newValue: string | null;

  createdAt: string | Date;

  user: TaskActivityUser;
}

export interface TaskActivityListResponse {
  activities: TaskActivity[];
}
