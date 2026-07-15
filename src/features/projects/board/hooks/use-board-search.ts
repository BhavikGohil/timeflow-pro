"use client";

import { useMemo } from "react";

import type { BoardColumn } from "../types/project-board";

interface UseBoardSearchParams {
  columns: BoardColumn[];
  search: string;
}

export function useBoardSearch({
  columns,
  search,
}: UseBoardSearchParams): BoardColumn[] {
  return useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return columns;
    }

    return columns.map((column) => ({
      ...column,
      tasks: column.tasks.filter((task) => {
        const assigneeName = task.assignee
          ? `${task.assignee.firstName} ${task.assignee.lastName}`.toLowerCase()
          : "";

        return (
          task.name.toLowerCase().includes(query) ||
          task.priority.toLowerCase().includes(query) ||
          task.status.toLowerCase().includes(query) ||
          assigneeName.includes(query)
        );
      }),
    }));
  }, [columns, search]);
}