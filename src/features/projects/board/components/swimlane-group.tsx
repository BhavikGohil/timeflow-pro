"use client";

import type { BoardTask } from "../types/project-board";
import type { Swimlane } from "../types/board-grouping";

import { SortableColumn } from "./sortable-column";
import { SwimlaneHeader } from "./swimlane-header";
import { SwimlaneMetrics } from "./swimlane-metrics";

interface SwimlaneGroupProps {
  projectId: string;
  lane: Swimlane;
  collapsed: boolean;
  onToggle: () => void;
  onTaskClick?: (task: BoardTask) => void;
}

export function SwimlaneGroup({
  projectId,
  lane,
  collapsed,
  onToggle,
  onTaskClick,
}: SwimlaneGroupProps) {
  const taskCount = lane.columns.reduce(
    (sum, column) => sum + column.tasks.length,
    0,
  );

  return (
    <div className="space-y-4">
      <SwimlaneHeader
        title={lane.title}
        count={taskCount}
        collapsed={collapsed}
        onToggle={onToggle}
      />

      <div className="px-1">
        <SwimlaneMetrics lane={lane} />
      </div>

      {!collapsed && (
        <div className="overflow-x-auto overflow-y-hidden">
          <div className="flex w-max gap-6">
            {lane.columns.map((column) => (
              <SortableColumn
                key={`${lane.id}-${column.id}`}
                projectId={projectId}
                column={column}
                onTaskClick={onTaskClick}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
