"use client";

import { ChevronDown, ChevronRight } from "lucide-react";

interface SwimlaneHeaderProps {
  title: string;
  count: number;
  collapsed: boolean;
  onToggle: () => void;
}

export function SwimlaneHeader({
  title,
  count,
  collapsed,
  onToggle,
}: SwimlaneHeaderProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center justify-between rounded-lg border bg-background px-4 py-3 transition-colors hover:bg-muted"
    >
      <div className="flex items-center gap-3">
        {collapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronDown className="h-4 w-4" />
        )}

        <span className="font-semibold">{title}</span>

        <span className="rounded bg-muted px-2 py-0.5 text-xs">{count}</span>
      </div>

      {/* metrics rendered by parent */}
    </button>
  );
}
