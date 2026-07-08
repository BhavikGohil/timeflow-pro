export interface TaskComment {
  id: string;
  comment: string;
  createdAt: string;

  user: {
    id: string;
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
  };
}