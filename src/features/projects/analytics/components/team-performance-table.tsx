"use client";

import { useProjectAnalytics } from "../hooks/use-project-analytics";

export function TeamPerformanceTable() {
  const { data } = useProjectAnalytics();

  if (!data?.teamPerformance?.length) {
    return null;
  }

  return (
    <div className="space-y-2">
      {data.teamPerformance.map((member) => (
        <div
          key={member.userId}
          className="flex items-center justify-between border-b py-2"
        >
          <span>{member.name}</span>

          <span>{member.completedTasks} tasks</span>
        </div>
      ))}
    </div>
  );
}
