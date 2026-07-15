"use client";

interface ProjectStatItemProps {
  label: string;
  value: number | string;
}

export function ProjectStatItem({ label, value }: ProjectStatItemProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border p-3">
      <span className="text-muted-foreground">{label}</span>

      <span className="font-semibold">{value}</span>
    </div>
  );
}
