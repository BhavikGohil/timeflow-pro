"use client";

interface Props {
  updatedAt: Date;
}

export function DashboardLastUpdated({
  updatedAt,
}: Props) {
  return (
    <span className="text-sm text-muted-foreground">
      Last updated:{" "}
      {updatedAt.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}
    </span>
  );
}