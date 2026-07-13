import { ProjectStatus } from "@prisma/client";

export interface TimelineOverviewItem {
  id: string;
  projectCode: string;
  projectName: string;
  status: ProjectStatus;
  startDate: Date | null;
  dueDate: Date | null;
  progress: number;
  daysRemaining: number | null;
}

export interface TimelineOverviewResponse {
  timelines: TimelineOverviewItem[];
}
