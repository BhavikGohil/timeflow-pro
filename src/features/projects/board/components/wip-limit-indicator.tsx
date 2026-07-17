"use client";

import { AlertTriangle } from "lucide-react";

interface Props {
  current: number;
  limit: number;
}

export function WipLimitIndicator({ current, limit }: Props) {
  const exceeded = current > limit;

  return (
    <div
      className={[
        "flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium",
        exceeded
          ? "bg-destructive/10 text-destructive"
          : "bg-muted text-muted-foreground",
      ].join(" ")}
    >
      {exceeded && <AlertTriangle className="h-3.5 w-3.5" />}

      <span>
        {current} / {limit}
      </span>
    </div>
  );
}
