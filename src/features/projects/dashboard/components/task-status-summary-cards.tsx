import type { TaskStatusChartSummary } from "../types/task-status-chart.type";

import { TaskStatusSummary } from "./task-status-summary";

interface Props {
  data: TaskStatusChartSummary;
}

export function TaskStatusSummaryCards({
  data,
}: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <TaskStatusSummary
        title="Total Tasks"
        value={data.totalTasks}
      />

      <TaskStatusSummary
        title="Completed Tasks"
        value={data.completedTasks}
      />

      <TaskStatusSummary
        title="Overdue Tasks"
        value={data.overdueTasks}
      />
    </div>
  );
}