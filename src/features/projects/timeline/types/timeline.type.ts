export type TimelineEventType = "PROJECT" | "MILESTONE" | "TASK";

export type TimelineEventStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "ON_HOLD"
  | "OVERDUE"
  | "CANCELLED";

export interface TimelineEvent {
  id: string;

  title: string;

  description?: string | null;

  type: TimelineEventType;

  status: TimelineEventStatus;

  startDate: string;

  endDate: string | null;

  dueDate: string | null;

  projectId: string;

  projectName: string;

  color?: string | null;

  progress?: number;

  isMilestone: boolean;
}

export interface TimelineSummary {
  totalEvents: number;

  projectCount: number;

  milestoneCount: number;

  taskCount: number;
}

export interface ProjectTimelineResponse {
  events: TimelineEvent[];

  summary: TimelineSummary;
}

export interface TimelineFilter {
  projectId?: string;

  status?: TimelineEventStatus;

  type?: TimelineEventType;

  from?: string;

  to?: string;
}

export type TimelineZoomLevel = "DAY" | "WEEK" | "MONTH" | "QUARTER" | "YEAR";
