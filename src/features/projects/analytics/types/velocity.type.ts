export interface VelocityPoint {
  week: string;
  completedTasks: number;
}

export interface TaskVelocitySummary {
  averageCompleted: number;
  highestWeek: number;
  lowestWeek: number;
}

export interface TaskVelocityResponse {
  summary: TaskVelocitySummary;
  velocity: VelocityPoint[];
}
