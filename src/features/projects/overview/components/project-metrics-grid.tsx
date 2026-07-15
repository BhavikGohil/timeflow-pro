"use client";

import { ProjectHealthCard } from "./project-health-card";
import { ProjectProgressCard } from "./project-progress-card";
import { QuickStatsCard } from "./quick-stats-card";

interface Props {
  data: {
    health: {
      score: number;
      label: "Excellent" | "Good" | "At Risk" | "Critical";
    };
    progress: {
      completed: number;
      total: number;
      percentage: number;
    };
    openTasks: number;
    completedTasks: number;
    memberCount: number;
  };
}

export function ProjectMetricsGrid({ data }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <ProjectHealthCard health={data.health} />

      <ProjectProgressCard progress={data.progress} />

      <QuickStatsCard
        openTasks={data.openTasks}
        completedTasks={data.completedTasks}
        members={data.memberCount}
      />
    </div>
  );
}
