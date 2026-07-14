import type { MilestoneSummary } from "../types/milestone.type";

interface Props {
  summary: MilestoneSummary;
}

export function MilestoneSummary({ summary }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-5">
      <SummaryCard label="Total" value={summary.total} />

      <SummaryCard label="Completed" value={summary.completed} />

      <SummaryCard label="Pending" value={summary.pending} />

      <SummaryCard label="Overdue" value={summary.overdue} />

      <SummaryCard label="Progress" value={`${summary.progress}%`} />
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
