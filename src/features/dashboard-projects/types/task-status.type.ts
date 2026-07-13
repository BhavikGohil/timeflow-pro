export interface TaskStatusItem {
  status: string;
  count: number;
}

export interface TaskStatusSummary {
  totalTasks: number;
  todo: number;
  inProgress: number;
  inReview: number;
  blocked: number;
  completed: number;
  cancelled: number;
  overdue: number;
  chart: TaskStatusItem[];
}

export interface TaskStatusResponse {
  summary: TaskStatusSummary;
}
