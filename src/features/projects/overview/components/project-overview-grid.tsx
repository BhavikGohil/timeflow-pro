"use client";

import type { ProjectOverviewResponse } from "../types/project-overview";

import { ProjectMetricsGrid } from "./project-metrics-grid";
import { RecentActivityCard } from "./recent-activity-card";
import { UpcomingDeadlinesCard } from "./upcoming-deadlines-card";
import { TeamSnapshotCard } from "./team-snapshot-card";
import { QuickActionsCard } from "./quick-actions-card";

interface Props {
  overview: ProjectOverviewResponse;
}

export function ProjectOverviewGrid({ overview }: Props) {
  return (
    <div className="space-y-6">
      <ProjectMetricsGrid
        data={{
          health: overview.health,
          progress: overview.progress,
          openTasks: overview.openTasks,
          completedTasks: overview.completedTasks,
          memberCount: overview.members.length,
        }}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentActivityCard activities={overview.recentActivities} />

        <UpcomingDeadlinesCard deadlines={overview.upcomingDeadlines} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <TeamSnapshotCard members={overview.members} />

        <QuickActionsCard projectId={overview.id} />
      </div>
    </div>
  );
}
