import type { ProjectStatus } from "@prisma/client";

export interface ProjectHealth {
  score: number;
  label: "Excellent" | "Good" | "At Risk" | "Critical";
}

export interface OverviewProgress {
  completed: number;
  total: number;
  percentage: number;
}

export interface OverviewDeadline {
  id: string;
  title: string;
  dueDate: string;
  priority: string;
}

export interface OverviewMember {
  id: string;
  name: string;
  avatar?: string | null;
}

export interface ProjectOverviewResponse {
  id: string;
  name: string;

  status: ProjectStatus;

  health: ProjectHealth;

  progress: OverviewProgress;

  members: OverviewMember[];

  upcomingDeadlines: OverviewDeadline[];

  recentActivities: {
    id: string;
    title: string;
    type: string;
    createdAt: string;
  }[];

  openTasks: number;

  completedTasks: number;
}
export interface RecentActivity {
  id: string;
  title: string;
  type: string;
  createdAt: string;
}

export interface OverviewDeadline {
  id: string;
  title: string;
  dueDate: string;
  priority: string;
}

export interface ProjectOverviewResponse {
  id: string;
  name: string;

  status: ProjectStatus;

  health: ProjectHealth;

  progress: OverviewProgress;

  members: OverviewMember[];

  upcomingDeadlines: OverviewDeadline[];

  recentActivities: RecentActivity[];

  openTasks: number;

  completedTasks: number;
}
