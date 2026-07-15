"use client";

import type { BoardFilters } from "../types/board-filters";

import { PriorityFilter } from "./priority-filter";
import { StatusFilter } from "./status-filter";
import { AssigneeFilter } from "./assignee-filter";

interface Assignee {
  id: string;
  name: string;
}

interface Props {
  filters: BoardFilters;
  assignees: Assignee[];
  onChange(filters: BoardFilters): void;
}

export function BoardFilterToolbar({ filters, assignees, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      <PriorityFilter
        value={filters.priorities}
        onChange={(priorities) =>
          onChange({
            ...filters,
            priorities,
          })
        }
      />

      <StatusFilter
        value={filters.statuses}
        onChange={(statuses) =>
          onChange({
            ...filters,
            statuses,
          })
        }
      />

      <AssigneeFilter
        assignees={assignees}
        value={filters.assignees}
        onChange={(assignees) =>
          onChange({
            ...filters,
            assignees,
          })
        }
      />
    </div>
  );
}
