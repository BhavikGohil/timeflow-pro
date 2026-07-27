import type { TaskTimelineSummary } from "../types/task-timeline.type";

interface Props {
  summary: TaskTimelineSummary;
}

export function TaskTimelineSummary({ summary }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-5">
      <SummaryCard label="Total Tasks" value={summary.total} />

      <SummaryCard label="Completed" value={summary.completed} />

      <SummaryCard label="In Progress" value={summary.inProgress} />

      <SummaryCard label="Overdue" value={summary.overdue} />

      {/* <SummaryCard label="Progress" value={`${summary.progress}%`} /> */}
    </div>
  );
}

interface SummaryCardProps {
  label: string;
  value: number | string;
}

function SummaryCard({ label, value }: SummaryCardProps) {
  return (
    <div className="rounded-lg border p-4">
      <div className="text-sm text-muted-foreground">{label}</div>

      <div className="mt-2 text-2xl font-bold">{value}</div>
    </div>
  );
}
