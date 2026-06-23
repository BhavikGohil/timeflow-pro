"use client";

import { useUsers } from "../hooks/use-users";
import { columns } from "../columns";
import { DataTable } from "@/components/tables/data-table";
import { useState } from "react";

import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";

export function UserTable() {
  const [sorting, setSorting] = useState<SortingState>([]);

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const [globalFilter, setGlobalFilter] = useState("");

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const { data, isLoading } = useUsers({
    page: pagination.pageIndex + 1,

    limit: pagination.pageSize,

    search: globalFilter,
  });

  return (
    <>
      <DataTable
        columns={columns}
        data={data?.items ?? []}
        loading={isLoading}
        totalCount={data?.total ?? 0}
        pagination={pagination}
        onPaginationChange={setPagination}
        sorting={sorting}
        onSortingChange={setSorting}
        columnFilters={columnFilters}
        onColumnFiltersChange={setColumnFilters}
        globalFilter={globalFilter}
        onGlobalFilterChange={setGlobalFilter}
      />
    </>
  );
}
