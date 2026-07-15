"use client";

import { BoardFilterToolbar } from "./board-filter-toolbar";
import { BoardGroupSelect } from "./board-group-select";
import { BoardSearch } from "./board-search";
import type { BoardFilters } from "../types/board-filters";
import type { BoardGrouping } from "../types/board-grouping";

interface AssigneeOption {
  id: string;
  name: string;
}

interface BoardToolbarProps {
  grouping: BoardGrouping;
  onGroupingChange(grouping: BoardGrouping): void;

  search: string;
  onSearchChange(value: string): void;

  filters: BoardFilters;
  assignees: AssigneeOption[];
  onFiltersChange(filters: BoardFilters): void;
}
export function BoardToolbar({
  grouping,
  onGroupingChange,
  search,
  onSearchChange,
  filters,
  assignees,
  onFiltersChange,
}: BoardToolbarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border bg-background p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="text-lg font-semibold">Kanban Board</h2>

        <p className="text-sm text-muted-foreground">
          Manage project work visually.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <BoardSearch value={search} onChange={onSearchChange} />

        <BoardGroupSelect value={grouping} onChange={onGroupingChange} />
        <BoardFilterToolbar
          filters={filters}
          assignees={assignees}
          onChange={onFiltersChange}
        />
      </div>
    </div>
  );
}
