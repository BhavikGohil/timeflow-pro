"use client";

import { Checkbox } from "@/components/ui/checkbox";

import type { BoardFilters } from "../types/board-filters";

interface Props {
  filters: BoardFilters;
  onChange(filters: BoardFilters): void;
}

export function BoardFilterPanel({ filters, onChange }: Props) {
  return (
    <div className="rounded-lg border p-4 space-y-4">
      <h3 className="font-semibold">Filters</h3>

      <div className="flex items-center gap-3">
        <Checkbox
          checked={filters.showCompleted}
          onCheckedChange={(checked) =>
            onChange({
              ...filters,
              showCompleted: checked === true,
            })
          }
        />

        <span className="text-sm">Show completed tasks</span>
      </div>
    </div>
  );
}
