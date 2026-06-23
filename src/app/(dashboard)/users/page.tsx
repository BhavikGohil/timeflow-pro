"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/tables/data-table";
import { useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

const data: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@test.com",
    role: "Admin",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@test.com",
    role: "Manager",
  },
];

const columns: ColumnDef<User>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "role",
    header: "Role",
  },
];

export default function UsersPage() {
  const [sorting, setSorting] =
  useState<SortingState>([]);

const [columnFilters, setColumnFilters] =
  useState<ColumnFiltersState>([]);

const [globalFilter, setGlobalFilter] =
  useState("");

const [pagination, setPagination] =
  useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  return (
    <DataTable
      columns={columns}
      data={data}
      loading={false}
      totalCount={data.length}
      pagination={pagination}
      onPaginationChange={setPagination}
      sorting={sorting}
      onSortingChange={setSorting}
      columnFilters={columnFilters}
      onColumnFiltersChange={setColumnFilters}
      globalFilter={globalFilter}
      onGlobalFilterChange={setGlobalFilter}
    />
  );
}