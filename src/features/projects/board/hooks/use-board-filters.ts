"use client";

import { useMemo } from "react";

import type { BoardColumn } from "../types/project-board";
import type { BoardFilters } from "../types/board-filters";

interface Params {
  columns: BoardColumn[];
  filters: BoardFilters;
}

export function useBoardFilters({ columns, filters }: Params) {
  return useMemo(() => {
    if (!filters) {
      return columns;
    }

    return columns.map((column) => ({
      ...column,

      tasks: column.tasks.filter((task) => {
        if (
          filters.priorities?.length &&
          !filters.priorities.includes(task.priority)
        ) {
          return false;
        }

        if (
          filters.statuses?.length &&
          !filters.statuses.includes(task.status)
        ) {
          return false;
        }

        if (
          filters.assignees?.length &&
          (!task.assignee || !filters.assignees.includes(task.assignee.id))
        ) {
          return false;
        }

        if (filters.showCompleted === false && task.status === "COMPLETED") {
          return false;
        }

        return true;
      }),
    }));
  }, [columns, filters]);
}
