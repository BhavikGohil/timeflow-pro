export interface TaskStatusChartItem {
  status: string;
  count: number;
}

export interface TaskStatusChartSummary {
  totalTasks: number;
  completedTasks: number;
  overdueTasks: number;
  chart: TaskStatusChartItem[];
}

export interface TaskStatusChartResponse {
  summary: TaskStatusChartSummary;
}
