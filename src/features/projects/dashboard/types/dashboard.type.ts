export interface ProjectDashboardSummary {
  totalProjects: number;

  activeProjects: number;

  completedProjects: number;

  onHoldProjects: number;

  archivedProjects: number;

  totalClients: number;

  totalMembers: number;

  totalTasks: number;

  completedTasks: number;

  overdueTasks: number;

  totalBudget: number;

  averageProgress: number;
}

export interface ProjectDashboardResponse {
  summary: ProjectDashboardSummary;
}
