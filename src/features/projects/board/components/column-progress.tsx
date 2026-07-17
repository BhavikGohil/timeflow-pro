"use client";

interface Props {
  completed: number;
  total: number;
}

export function ColumnProgress({ completed, total }: Props) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs">
        <span>
          {completed} / {total}
        </span>
        <span>{percent}%</span>
      </div>

      <div className="h-2 rounded bg-muted overflow-hidden">
        <div
          className="h-full bg-primary transition-all"
          style={{
            width: `${percent}%`,
          }}
        />
      </div>
    </div>
  );
}
