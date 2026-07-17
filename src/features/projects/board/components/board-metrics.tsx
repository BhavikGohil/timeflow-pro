"use client";

import type { ProjectBoardResponse } from "../types/project-board";

import { getBoardSummary } from "../utils/get-board-summary";

interface Props {
  board: ProjectBoardResponse;
}

export function BoardMetrics({ board }: Props) {
  const summary = getBoardSummary(board);

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
      <MetricCard label="Tasks" value={summary.totalTasks} />

      <MetricCard label="Completed" value={summary.completedTasks} />

      <MetricCard label="Progress" value={`${summary.progress}%`} />

      <MetricCard label="Estimated" value={`${summary.estimatedHours}h`} />

      <MetricCard label="Actual" value={`${summary.actualHours}h`} />
    </div>
  );
}

interface MetricCardProps {
  label: string;
  value: string | number;
}

function MetricCard({ label, value }: MetricCardProps) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <p className="text-sm text-muted-foreground">{label}</p>

      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}
