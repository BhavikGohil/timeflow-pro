"use client";

import { useMemo, useState } from "react";
import {
  PaginationState,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  RowSelectionState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/tables/data-table";

import { useTimeEntries } from "../hooks/use-time-entries";
import { getTimeColumns } from "./time-columns";
import type { TimeEntry } from "../types/time-entry";

export function TimesheetTable() {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = useState("");

  const { data, isLoading, isFetching } = useTimeEntries({
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
  });

  const columns = useMemo(() => getTimeColumns(), []);

  return (
    <DataTable<TimeEntry>
      columns={columns}
      data={data?.data ?? []}
      loading={isLoading || isFetching}
      totalCount={data?.totalCount ?? 0}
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
