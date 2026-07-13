"use client";

import { useProjectAnalytics } from "../hooks/use-project-analytics";

import { AnalyticsMetricCard } from "./analytics-metric-card";

export function AnalyticsOverview() {
  const { data } = useProjectAnalytics();

  if (!data) return null;

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <AnalyticsMetricCard
        title="Created Tasks"
        value={data.summary.createdTasks}
      />

      <AnalyticsMetricCard
        title="Completed Tasks"
        value={data.summary.completedTasks}
      />

      <AnalyticsMetricCard
        title="Completion Rate"
        value={`${data.summary.completionRate}%`}
      />

      <AnalyticsMetricCard
        title="Average / Day"
        value={data.summary.averageCompletedPerDay}
      />
    </div>
  );
}
