export interface TaskComment {
  id: string;

  taskId: string;

  userId: string;

  comment: string;

  createdAt: string;

  updatedAt: string;

  user: {
    id: string;
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
  };
}
