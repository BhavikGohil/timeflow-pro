"use client";

import { useState } from "react";

import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
  VisibilityState,
  RowSelectionState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/tables/data-table";

import { getTimesheetColumns } from "./timesheet-columns";
import { PendingTimesheet } from "../types/pending-timesheet.type";

interface Props {
  entries: PendingTimesheet[];
}

export default function TimesheetApprovalTable({ entries }: Props) {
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
    <DataTable
      columns={getTimesheetColumns()}
      data={entries}
      loading={false}
      totalCount={entries.length}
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
