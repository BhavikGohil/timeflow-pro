"use client";

import {
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  DollarSign,
  FolderKanban,
  Users,
} from "lucide-react";

import { OverviewCard } from "./overview-card";

import { useProjectDashboard } from "../hooks/use-project-dashboard";

export function OverviewCards() {
  const { data, isLoading } = useProjectDashboard();

  if (isLoading || !data) {
    return (
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-36 animate-pulse rounded-lg bg-muted" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <OverviewCard
        title="Total Projects"
        value={data.totalProjects}
        icon={<FolderKanban className="size-6" />}
      />

      <OverviewCard
        title="Active Projects"
        value={data.activeProjects}
        icon={<BriefcaseBusiness className="size-6" />}
      />

      <OverviewCard
        title="Completed Projects"
        value={data.completedProjects}
        icon={<CheckCircle2 className="size-6" />}
      />

      <OverviewCard
        title="Team Members"
        value={data.totalMembers}
        icon={<Users className="size-6" />}
      />

      <OverviewCard
        title="Total Tasks"
        value={data.totalTasks}
        icon={<FolderKanban className="size-6" />}
      />

      <OverviewCard
        title="Overdue Tasks"
        value={data.overdueTasks}
        icon={<Clock3 className="size-6" />}
      />

      <OverviewCard
        title="Average Progress"
        value={`${data.averageProgress}%`}
        icon={<CheckCircle2 className="size-6" />}
      />

      <OverviewCard
        title="Total Budget"
        value={`$${data.totalBudget.toLocaleString()}`}
        icon={<DollarSign className="size-6" />}
      />
    </div>
  );
}
