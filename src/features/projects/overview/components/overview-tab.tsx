"use client";

import { useProjectOverview } from "../hooks/use-project-overview";

import { OverviewHeader } from "./overview-header";
import { ProjectOverviewGrid } from "./project-overview-grid";
import { ProjectOverviewSkeleton } from "./project-overview-skeleton";

interface OverviewTabProps {
  projectId: string;
}

export function OverviewTab({ projectId }: OverviewTabProps) {
  const { data, isLoading, error } = useProjectOverview(projectId);

  if (isLoading) {
    return <ProjectOverviewSkeleton />;
  }

  if (error || !data) {
    return (
      <div className="rounded-lg border p-6 text-sm text-destructive">
        Unable to load project overview.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <OverviewHeader project={data} />

      <ProjectOverviewGrid overview={data} />
    </div>
  );
}
