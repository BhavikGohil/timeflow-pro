"use client";

import { useMemo, useState } from "react";
import { useTimeEntries } from "./use-time-entries";

export function useTimeTable() {
  const [search, setSearch] = useState("");

  const { data: result, isLoading } = useTimeEntries({
    page: 1,
    limit: 10,
  });

  const entries = useMemo(() => {
    const data = result?.data ?? [];

    if (!search) {
      return data;
    }

    const keyword = search.toLowerCase();

    return data.filter(
      (entry) =>
        entry.projectName.toLowerCase().includes(keyword) ||
        (entry.taskName?.toLowerCase().includes(keyword) ?? false),
    );
  }, [result?.data, search]);

  return {
    entries,
    isLoading,
    search,
    setSearch,
    totalCount: result?.totalCount ?? 0,
    page: result?.page ?? 1,
    limit: result?.limit ?? 10,
    totalPages: result?.totalPages ?? 1,
  };
}