export interface TeamRoleSummary {
  role: string;
  count: number;
}

export interface TeamWorkloadSummary {
  userId: string;
  name: string;
  avatarUrl: string | null;
  assignedTasks: number;
  completedTasks: number;
  activeProjects: number;
}

export interface TeamSummary {
  totalMembers: number;
  totalProjectManagers: number;
  totalTeamLeads: number;
  totalEmployees: number;
  roleDistribution: TeamRoleSummary[];
  workload: TeamWorkloadSummary[];
}

export interface TeamSummaryResponse {
  summary: TeamSummary;
}
