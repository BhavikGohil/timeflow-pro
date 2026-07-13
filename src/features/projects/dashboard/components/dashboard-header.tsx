"use client";

import { DashboardLastUpdated } from "./dashboard-last-updated";
import { DashboardRefreshButton } from "./dashboard-refresh-button";
import { DashboardTitle } from "./dashboard-title";

export function DashboardHeader() {
  const updatedAt = new Date();
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <DashboardTitle
        title="Project Dashboard"
        description="Analytics and insights for all projects."
      />

      <div className="flex items-center gap-3">
        <DashboardLastUpdated updatedAt={updatedAt} />

        <DashboardRefreshButton />
      </div>
    </div>
  );
}
