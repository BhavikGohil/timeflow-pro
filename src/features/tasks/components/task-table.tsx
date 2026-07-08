"use client";

import { useState } from "react";

import type {
  ColumnFiltersState,
  PaginationState,
  RowSelectionState,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/tables/data-table";

import type { Task } from "../types/task.type";

import { getTaskColumns } from "./task-columns";

interface UserOption {
  id: string;
  firstName: string;
  lastName: string;
}

interface Props {
  projectId: string;
  tasks: Task[];
  users: UserOption[];
}

export default function TaskTable({
  projectId,
  tasks,
  users,
}: Props) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const [columnFilters, setColumnFilters] =
    useState<ColumnFiltersState>([]);

  const [globalFilter, setGlobalFilter] = useState("");

  const [pagination, setPagination] =
    useState<PaginationState>({
      pageIndex: 0,
      pageSize: 10,
    });

  const [columnVisibility, setColumnVisibility] =
    useState<VisibilityState>({});

  const [rowSelection, setRowSelection] =
    useState<RowSelectionState>({});

  const taskColumns = getTaskColumns({
    projectId,
    users,
  });

  return (
    <DataTable
      columns={taskColumns}
      data={tasks}
      loading={false}
      totalCount={tasks.length}
      pagination={pagination}
      onPaginationChange={setPagination}
      sorting={sorting}
      onSortingChange={setSorting}
      columnFilters={columnFilters}
      onColumnFiltersChange={setColumnFilters}
      columnVisibility={columnVisibility}
      onColumnVisibilityChange={setColumnVisibility}
      globalFilter={globalFilter}
      onGlobalFilterChange={setGlobalFilter}
      rowSelection={rowSelection}
      onRowSelectionChange={setRowSelection}
    />
  );
}