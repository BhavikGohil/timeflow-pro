"use client";

import { useTimeEntries } from "../hooks/use-time-entries";
import { TimeEntriesTable } from "./time-entries-table";

export function RecentTimeEntries() {
  const { data, isLoading } = useTimeEntries({
    page: 1,
    limit: 10,
  });

  if (isLoading) {
    return null;
  }

  return <TimeEntriesTable data={data?.data ?? []} />;
}
