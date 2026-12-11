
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

import { monthlyTimesheetColumns } from "./monthly-timesheet-columns";

import type { MonthlyTimesheet } from "../types/monthly-timesheet";

interface Props {
  data: MonthlyTimesheet[];
}

export function MonthlyTimesheetTable({ data }: Props) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  return (
    <DataTable<MonthlyTimesheet>
      columns={monthlyTimesheetColumns}
      data={data}
      loading={false}
      totalCount={data.length}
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
