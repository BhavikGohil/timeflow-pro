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

import type { TimeEntry } from "../types/time-entry";
import { getTimeColumns } from "./time-columns";


interface Props {
  entries: TimeEntry[];
}

export default function TimeTable({ entries }: Props) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const [globalFilter, setGlobalFilter] = useState("");

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const columns = getTimeColumns();

  return (
    <DataTable
      columns={columns}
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
