export enum TimeEntryStatus {
  RUNNING = "RUNNING",
  PAUSED = "PAUSED",
  COMPLETED = "COMPLETED",
}

export enum TimeEntrySource {
  TIMER = "TIMER",
  MANUAL = "MANUAL",
}

export interface TimeEntry {
  id: string;

  projectId: string;
  taskId?: string | null;
  userId: string;

  description?: string | null;

  startTime: string;
  endTime?: string | null;

  durationSeconds: number;

  status: TimeEntryStatus;

  source: TimeEntrySource;

  billable: boolean;

  hourlyRate?: number | null;

  createdAt: string;
  updatedAt: string;
}
