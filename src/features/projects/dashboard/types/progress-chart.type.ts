export interface ProjectProgressChartItem {
  month: string;

  createdProjects: number;

  completedProjects: number;
}

export interface ProjectProgressChartResponse {
  chart: ProjectProgressChartItem[];
}
