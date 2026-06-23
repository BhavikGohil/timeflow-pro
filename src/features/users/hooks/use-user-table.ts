"use client";

import { useState } from "react";

import type { SortingState } from "@tanstack/react-table";

import type { UserFilters } from "../types/user-filter.type";

export function useUserTable() {
  const [filters, setFilters] =
    useState<UserFilters>({
      page: 1,
      limit: 10,
      search: "",
    });

  const [sorting, setSorting] =
    useState<SortingState>([]);

  return {
    filters,
    setFilters,

    sorting,
    setSorting,
  };
}