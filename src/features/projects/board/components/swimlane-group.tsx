"use client";

import type { Swimlane } from "../types/board-grouping";

import { SortableColumn } from "./sortable-column";

interface SwimlaneGroupProps {
  lane: Swimlane;
}

export function SwimlaneGroup({ lane }: SwimlaneGroupProps) {
  return (
    <div className="space-y-4">
      <div className="sticky left-0 z-10">
        <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
          {lane.title}
        </h3>
      </div>

      <div className="overflow-x-auto">
        <div className="flex min-w-max gap-6">
          {lane.columns.map((column) => (
            <SortableColumn key={`${lane.id}-${column.id}`} column={column} />
          ))}
        </div>
      </div>
    </div>
  );
}
