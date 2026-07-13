"use client";

import { useProjectAnalytics } from "../hooks/use-project-analytics";

import { AnalyticsSummaryCard } from "./analytics-summary-card";

export function AnalyticsSummary() {
  const { data, isPending } = useProjectAnalytics();

  if (isPending || !data) {
    return null;
  }

  const { summary } = data;

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <AnalyticsSummaryCard
        title="Created Tasks"
        value={summary.createdTasks}
      />

      <AnalyticsSummaryCard
        title="Completed Tasks"
        value={summary.completedTasks}
      />

      <AnalyticsSummaryCard
        title="Completion Rate"
        value={`${summary.completionRate}%`}
      />

      <AnalyticsSummaryCard
        title="Average Per Day"
        value={summary.averageCompletedPerDay}
      />
    </div>
  );
}
