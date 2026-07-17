"use client";

import { WipBadge } from "./wip-badge";

interface Props {
  title: string;
  taskCount: number;
  wipLimit?: number;
}

export function BoardColumnHeader({ title, taskCount, wipLimit }: Props) {
  return (
    <div className="flex items-center justify-between border-b px-4 py-3">
      <div>
        <h3 className="font-semibold">{title}</h3>

        <p className="text-xs text-muted-foreground">
          {taskCount} task{taskCount !== 1 && "s"}
        </p>
      </div>

      {wipLimit !== undefined ? (
        <WipBadge current={taskCount} limit={wipLimit} />
      ) : (
        <span className="rounded-full bg-muted px-2 py-1 text-xs">
          {taskCount}
        </span>
      )}
    </div>
  );
}
