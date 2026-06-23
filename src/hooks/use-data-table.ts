"use client";

import { useState } from "react";

import {
  PaginationState,
  SortingState,
  ColumnFiltersState,
} from "@tanstack/react-table";

export function useDataTable() {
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

  return {
    sorting,
    setSorting,

    columnFilters,
    setColumnFilters,

    globalFilter,
    setGlobalFilter,

    pagination,
    setPagination,
  };
}