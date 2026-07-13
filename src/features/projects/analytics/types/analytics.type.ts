export interface CompletionTrend {
  date: string;
  createdTasks: number;
  completedTasks: number;
}

export interface AnalyticsSummary {
  createdTasks: number;
  completedTasks: number;
  completionRate: number;
  averageCompletedPerDay: number;
}

export interface ProjectAnalyticsResponse {
  summary: AnalyticsSummary;
  completionTrend: CompletionTrend[];
}
export interface VelocityPoint {
  week: string;
  completedTasks: number;
}
export interface TeamPerformance {
  userId: string;
  name: string;
  completedTasks: number;
  completionRate: number;
}

export interface ProjectAnalyticsResponse {
  summary: AnalyticsSummary;

  completionTrend: CompletionTrend[];

  velocity: VelocityPoint[];

  teamPerformance: TeamPerformance[];
}
