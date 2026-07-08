export interface TaskChecklist {
  id: string;
  title: string;
  completed: boolean;
  sortOrder: number;
  completedAt: string | null;
  createdAt: string;
}