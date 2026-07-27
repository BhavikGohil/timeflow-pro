"use client";

import { useState } from "react";
import { pendingApprovalColumns } from "./pending-approval-columns";

import type {
  PaginationState,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  RowSelectionState,
} from "@tanstack/react-table";
import { PendingApproval } from "../types/pending-approval";
import { DataTable } from "@/components/tables/data-table";

interface Props {
  data: PendingApproval[];
  loading?: boolean;
  totalCount?: number;
}

export function PendingApprovalsTable({
  data,
  loading = false,
  totalCount = 0,
}: Props) {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

  const [globalFilter, setGlobalFilter] = useState("");

  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  return (
    <DataTable
      columns={pendingApprovalColumns}
      data={data}
      loading={loading}
      totalCount={totalCount}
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
