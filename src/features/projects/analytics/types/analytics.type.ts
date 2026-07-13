export interface CompletionTrend {
  date: string;
  createdTasks: number;
  completedTasks: number;
}

export interface ProjectAnalyticsResponse {
  completionTrend: CompletionTrend[];
}
